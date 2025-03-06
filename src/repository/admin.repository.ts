import { Types, ClientSession } from 'mongoose';
import {
  Admin,
  AdminDoc,
  AdminTransaction,
  Announcement,
  Player,
  PlayerDoc,
  PlayerTransaction,
  TrustedPartner,
} from '../models';
import {
  FiltersType,
  IAdmin,
  IAdminTransaction,
  IAnnouncement,
  IPlayerTransaction,
  ITrustedPartner,
  Sort,
  TransactionType,
} from '../types';
import { PaginationType } from '../types';
import { queryAggregator } from '../utility/queryAggregator';

export const createAdmin = async (data: IAdmin, session: ClientSession) => {
  try {
    const admin = Admin.build(data);
    return await admin.save({ session });
  } catch (error) {
    throw error;
  }
};

export const listAdmins = async (filter?: object, pagination?: PaginationType, sort?: Sort[]) => {
  try {
    filter = filter || {};
    sort = sort || [{ createdAt: -1 }];

    const baseQuery = Admin.aggregate([
      {
        $match: filter,
      },
      {
        $lookup: {
          from: 'admins',
          localField: 'createdBy',
          foreignField: '_id',
          as: 'manager',
        },
      },
      {
        $unwind: {
          path: '$manager',
          preserveNullAndEmptyArrays: true,
        },
      },
      {
        $project: {
          _id: 1,
          manager: '$manager.username',
          username: 1,
          balance: 1,
          lastLogin: 1,
          status: 1,
          accountType: 1,
          settingId: 1,
          createdBy: 1,
          createdAt: 1,
        },
      },
      {
        $sort: Object.assign({}, ...sort),
      },
    ]);

    return await queryAggregator(Admin, baseQuery, pagination);
  } catch (err) {
    throw err;
  }
};

export const findAdminByUsername = async (username: string) => {
  try {
    return await Admin.findOne({ username, status: true });
  } catch (err) {
    throw err;
  }
};

export const findAdminById = async (_id: Types.ObjectId) => {
  try {
    return Admin.aggregate([
      {
        $match: {
          _id,
        },
      },
      {
        $lookup: {
          from: 'settings',
          localField: 'settingId',
          foreignField: '_id',
          as: 'settings',
        },
      },
      {
        $unwind: {
          path: '$settings',
          preserveNullAndEmptyArrays: true,
        },
      },
      {
        $project: {
          _id: 1,
          username: 1,
          status: 1,
          balance: 1,
          createdBy: 1,
          accountType: 1,
          settingId: 1,
          totalRecharged: 1,
          cryptoBalance: 1,
          totalRedeemed: 1,
          settings: {
            _id: 1,
            holding: 1,
            minHolding: 1,
          },
        },
      },
    ]);
  } catch (err) {
    throw err;
  }
};

export const createAdminTransaction = async (data: IAdminTransaction, session?: ClientSession) => {
  try {
    await Admin.findByIdAndUpdate(
      data.cashierId,
      {
        $inc: {
          totalRecharged: data.transactionType == TransactionType.recharge ? data.transactionAmount : 0,
          totalRedeemed: data.transactionType == TransactionType.redeem ? data.transactionAmount : 0,
          balance: data.transactionType == TransactionType.redeem ? data.transactionAmount : -data.transactionAmount,
        },
      },
      { session },
    );
    const trx = AdminTransaction.build(data);
    return await trx.save({ session });
  } catch (error) {
    throw error;
  }
};

export const updateAdminBalance = async (
  id: Types.ObjectId,
  balance: number,
  session?: ClientSession,
): Promise<AdminDoc> => {
  try {
    return (await Admin.findByIdAndUpdate(id, { balance }, { new: true, session })) as unknown as AdminDoc;
  } catch (error) {
    throw error;
  }
};

export const updateCryptoBalance = async (
  id: Types.ObjectId,
  cryptoBalance: number,
  session?: ClientSession,
): Promise<AdminDoc> => {
  try {
    return (await Admin.findByIdAndUpdate(id, { cryptoBalance }, { new: true, session })) as unknown as AdminDoc;
  } catch (error) {
    throw error;
  }
};

export const updateAdminPassword = async (id: Types.ObjectId, password: string): Promise<AdminDoc> => {
  try {
    return (await Admin.findByIdAndUpdate(id, { password }, { new: true })) as unknown as AdminDoc;
  } catch (error) {
    throw error;
  }
};

export const updateAdminLastLogin = async (id: Types.ObjectId): Promise<AdminDoc | null> => {
  try {
    return await Admin.findByIdAndUpdate(id, { lastLogin: Date.now() }, { new: true });
  } catch (error) {
    throw error;
  }
};

export const findAdminChild = async (id: Types.ObjectId, searchText?: string) => {
  try {
    return await Admin.aggregate([
      {
        $match: { _id: { $in: [id] } },
      },
      {
        $graphLookup: {
          from: 'admins',
          startWith: '$_id',
          connectFromField: '_id',
          connectToField: 'createdBy',
          as: 'child',
        },
      },
      {
        $unwind: '$child',
      },
      {
        $match: {
          ...(searchText && {
            $or: [
              {
                'child.name': { $regex: searchText, $options: 'i' },
              },
              {
                'child.username': { $regex: searchText, $options: 'i' },
              },
            ],
          }),
        },
      },
      {
        $facet: {
          matchingAdmin: [
            {
              $group: {
                _id: '$_id',
                child: { $addToSet: '$child' },
              },
            },
          ],
          allChildren: [
            {
              $graphLookup: {
                from: 'admins',
                startWith: '$child._id',
                connectFromField: '_id',
                connectToField: 'createdBy',
                as: 'allChildren',
              },
            },
            { $unwind: '$allChildren' },
            { $sort: { 'allChildren.createdAt': -1 } },
            {
              $group: {
                _id: '$_id',
                allChildren: { $addToSet: '$allChildren' },
              },
            },
          ],
          matchingAdminChildren: [
            {
              $graphLookup: {
                from: 'admins',
                startWith: '$child._id',
                connectFromField: '_id',
                connectToField: 'createdBy',
                as: 'matchingAdminChildren',
              },
            },
            { $unwind: '$matchingAdminChildren' },
            { $sort: { 'matchingAdminChildren.createdAt': -1 } },
            {
              $group: {
                _id: '$_id',
                matchingAdminChildren: { $addToSet: '$matchingAdminChildren' },
              },
            },
          ],
        },
      },
      {
        $project: {
          matchingAdmins: { $arrayElemAt: ['$matchingAdmin', 0] },
          allChildren: { $arrayElemAt: ['$allChildren', 0] },
          matchingAdminChildren: { $arrayElemAt: ['$matchingAdminChildren', 0] },
        },
      },
    ]);
  } catch (err) {
    throw err;
  }
};

export const toggleAdminStatus = async (id: Types.ObjectId, status: boolean) => {
  try {
    return await Admin.findByIdAndUpdate(id, { status }, { new: true });
  } catch (err) {
    throw err;
  }
};

export const createAnnouncement = async (data: IAnnouncement) => {
  try {
    const announcement = Announcement.build(data);
    return await announcement.save();
  } catch (err) {
    throw err;
  }
};

export const listAnnouncements = async (filter?: object, sort?: Sort[], pagination?: PaginationType) => {
  try {
    filter = filter || {};
    sort = sort || [{ createdAt: -1 }];
    const baseQuery = Announcement.aggregate([
      { $match: filter },
      {
        $sort: Object.assign({}, ...sort),
      },
    ]);
    return await queryAggregator(Announcement, baseQuery, pagination);
  } catch (err) {
    throw err;
  }
};

export const findAnnouncementById = async (id: Types.ObjectId) => {
  try {
    return await Announcement.findById(id);
  } catch (err) {
    throw err;
  }
};

export const destroyAnnouncement = async (id: Types.ObjectId) => {
  try {
    return await Announcement.findByIdAndUpdate(id, { isDeleted: true });
  } catch (err) {
    throw err;
  }
};

export const updateAnnouncement = async (id: Types.ObjectId, data: IAnnouncement) => {
  try {
    return await Announcement.findByIdAndUpdate(id, data, { new: true });
  } catch (err) {
    throw err;
  }
};

export const findChildByAdminId = async (id: Types.ObjectId, searchText?: string, pagination?: PaginationType) => {
  try {
    return await Admin.aggregate([
      {
        $match: { _id: { $in: [id] } },
      },
      {
        $graphLookup: {
          from: 'admins',
          startWith: '$_id',
          connectFromField: '_id',
          connectToField: 'createdBy',
          as: 'child',
        },
      },
      {
        $unwind: '$child',
      },
      {
        $match: {
          ...(searchText && {
            $or: [
              {
                'child.name': { $regex: searchText, $options: 'i' },
              },
              {
                'child.username': { $regex: searchText, $options: 'i' },
              },
            ],
          }),
        },
      },
      {
        $group: {
          _id: '$_id',
          child: { $addToSet: '$child' },
        },
      },
      {
        $facet: {
          rows: [
            { $unwind: '$child' },
            { $skip: pagination?.offset || 0 },
            { $limit: pagination?.limit || 20 },
            {
              $group: {
                _id: '$_id',
                child: { $push: '$child' },
              },
            },
          ],
          count: [{ $unwind: '$child' }, { $count: 'count' }],
        },
      },
      // {
      //   $project: {
      //     _id: '$_id',
      //     child: {
      //       $map: {
      //         input: '$child',
      //         as: 'ch',
      //         in: {
      //           _id: '$$ch._id',
      //           username: '$$ch.username',
      //           balance: '$$ch.balance',
      //           accountType: '$$ch.accountType',
      //           createdBy: '$$ch.createdBy',
      //           lastLogin: '$$ch.lastLogin',
      //           createdAt: '$$ch.createdAt',
      //           __v: '$$ch.__v',
      //         },
      //       },
      //     },
      //   },
      // },
    ]);
    // return await queryAggregator(Admin, baseQuery, pagination);
  } catch (err) {
    throw err;
  }
};

export const getChildByAdminId = async (filter: object) => {
  try {
    filter = filter || {};
    return await Admin.aggregate([
      {
        $match: filter,
      },
      {
        $graphLookup: {
          from: 'admins',
          startWith: '$_id',
          connectFromField: '_id',
          connectToField: 'createdBy',
          as: 'child',
          maxDepth: 7,
          depthField: 'level',
        },
      },
      {
        $project: {
          _id: 1,
          name: 1, // Include the fields of the root document as needed
          child: {
            $map: {
              input: '$child',
              as: 'c',
              in: {
                _id: '$$c._id',
                username: '$$c.username',
                accountType: '$$c.accountType',
                createdBy: '$$c.createdBy',
                level: '$$c.level',
              },
            },
          },
        },
      },
    ]);
  } catch (err) {
    throw err;
  }
};

export const createTrustedPartner = async (data: ITrustedPartner) => {
  try {
    const partner = TrustedPartner.build(data);
    return await partner.save();
  } catch (err) {
    throw err;
  }
};

export const listTrustedPartner = async (filter?: object, sort?: Sort[], pagination?: PaginationType) => {
  try {
    filter = filter || { isDeleted: false, isActive: true };
    sort = sort || [{ createdAt: -1 }];
    const baseQuery = TrustedPartner.aggregate([
      { $match: filter },
      {
        $sort: Object.assign({}, ...sort),
      },
    ]);
    return await queryAggregator(TrustedPartner, baseQuery, pagination);
  } catch (err) {
    throw err;
  }
};

export const updateTrustedPartner = async (id: Types.ObjectId, data: Partial<ITrustedPartner>) => {
  try {
    return await TrustedPartner.findByIdAndUpdate(id, data, { new: true });
  } catch (err) {
    throw err;
  }
};

export const findTrustedPartnerById = async (id: Types.ObjectId) => {
  try {
    return await TrustedPartner.findById(id);
  } catch (err) {
    throw err;
  }
};

export const destroyTrustedPartner = async (id: Types.ObjectId) => {
  try {
    return await TrustedPartner.findByIdAndUpdate(id, { isDeleted: true, isActive: false }, { new: true });
  } catch (err) {
    throw err;
  }
};

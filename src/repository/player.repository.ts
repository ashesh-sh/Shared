import { ClientSession, Types } from 'mongoose';
import {
  Admin,
  AdminDoc,
  CryptoTransaction,
  CryptoTransactionDoc,
  Player,
  PlayerDoc,
  PlayerLoginLog,
  PlayerTransaction,
  PlayerXp,
} from '../models';
import {
  ICryptoTransaction,
  IPlayer,
  IPlayerLoginLog,
  IPlayerTransaction,
  IPlayerXp,
  PaginationType,
  PlayerXpSources,
  PlayerXpStatus,
  Sort,
  TransactionType,
} from '../types';
import { queryAggregator } from '../utility/queryAggregator';

export const findPlayerById = (id: Types.ObjectId) => {
  try {
    return Player.findById(id);
  } catch (error) {
    throw error;
  }
};

export const updatePlayerBalance = async (
  id: Types.ObjectId,
  balance: number,
  session?: ClientSession,
): Promise<PlayerDoc> => {
  try {
    return (await Player.findByIdAndUpdate(id, { balance }, { new: true, session })) as unknown as PlayerDoc;
  } catch (error) {
    throw error;
  }
};

export const updatePlayer = async (id: Types.ObjectId, data: Partial<IPlayer>) => {
  try {
    return (await Player.findByIdAndUpdate(id, data, { new: true })) as unknown as PlayerDoc;
  } catch (error) {}
};

export const createPlayer = async (data: IPlayer, session: ClientSession) => {
  try {
    const player = Player.build(data);
    return await player.save({ session });
  } catch (error) {
    throw error;
  }
};

export const findPlayerWithSettingsManager = (id: Types.ObjectId) => {
  try {
    return Player.aggregate([
      {
        $match: {
          _id: id,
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
        $lookup: {
          from: 'admins',
          localField: 'createdBy',
          foreignField: '_id',
          as: 'store',
        },
      },
      {
        $unwind: {
          path: '$settings',
          preserveNullAndEmptyArrays: true,
        },
      },
      {
        $unwind: {
          path: '$store',
          preserveNullAndEmptyArrays: true,
        },
      },
      {
        $project: {
          _id: 1,
          username: 1,
          balance: 1,
          cryptoBalance: 1,
          status: 1,
          lastLogin: 1,
          createdBy: 1,
          settings: 1,
          store: {
            _id: 1,
            username: 1,
            totalSpent: 1,
            totalRedeem: 1,
          },
        },
      },
    ]);
  } catch (error) {
    throw error;
  }
};

export const findPlayerByUsername = (username: string) => {
  try {
    return Player.findOne({ username, status: true });
  } catch (error) {
    throw error;
  }
};

export const findPlayerByEmail = (email: string) => {
  try {
    return Player.findOne({ email });
  } catch (error) {
    throw error;
  }
};

export const findPlayerByPhoneNumber = (phoneNumber: string, countryCode: string) => {
  try {
    return Player.findOne({ phoneNumber, status: true, countryCode });
  } catch (error) {
    throw error;
  }
};

export const createPlayerTransaction = async (data: IPlayerTransaction, session?: ClientSession) => {
  try {
    await Admin.findByIdAndUpdate(
      data.adminId,
      {
        $inc: {
          totalRecharged: data.transactionType == TransactionType.recharge ? data.transactionAmount : 0,
          totalRedeemed: data.transactionType == TransactionType.redeem ? data.transactionAmount : 0,
          balance: data.transactionType == TransactionType.redeem ? data.transactionAmount : -data.transactionAmount,
          cryptoBalance: data.remark == 'CRYPTO' ? data.transactionAmount : 0,
          // holdBalance: data.remark == 'CRYPTO' ? -data.
        },
      },
      { session },
    );
    const trx = PlayerTransaction.build(data);
    return await trx.save({ session });
  } catch (error) {
    throw error;
  }
};

export const getAveragePlayerTransaction = async (id: Types.ObjectId) => {
  try {
    return PlayerTransaction.aggregate([
      {
        $match: {
          playerId: id,
          transactionType: TransactionType.recharge,
        },
      },
      {
        $sort: { createdAt: -1 },
      },
      {
        $limit: 5,
      },
      {
        $group: {
          _id: '$playerId',
          average: { $avg: '$transactionAmount' },
        },
      },
    ]);
  } catch (error) {
    throw error;
  }
};

export const updatePlayerPassword = async (id: Types.ObjectId, password: string): Promise<PlayerDoc> => {
  try {
    return (await Player.findByIdAndUpdate(id, { password }, { new: true })) as unknown as PlayerDoc;
  } catch (error) {
    throw error;
  }
};

export const listPlayers = async (filter?: object, pagination?: PaginationType, sort?: Sort[]) => {
  try {
    filter = filter || {};
    sort = sort || [{ createdAt: -1 }];
    const baseQuery = Player.aggregate([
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
          preserveNullAndEmptyArrays: false,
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
          createdBy: 1,
          createdAt: 1,
        },
      },
      {
        $sort: Object.assign({}, ...sort),
      },
    ]);

    return await queryAggregator(Player, baseQuery, pagination);
  } catch (error) {
    throw error;
  }
};

export const updatePlayerLastLogin = async (id: Types.ObjectId): Promise<AdminDoc | null> => {
  try {
    return await Player.findByIdAndUpdate(id, { lastLogin: Date.now() }, { new: true });
  } catch (error) {
    throw error;
  }
};

export const togglePlayerStatus = async (id: Types.ObjectId, status: boolean) => {
  try {
    return await Player.findByIdAndUpdate(id, { status }, { new: true });
  } catch (err) {
    throw err;
  }
};

export const findPlayerByDeviceId = async (deviceId: string): Promise<PlayerDoc | null> => {
  try {
    return await Player.findOne({
      deviceIds: { $in: [deviceId] },
    });
  } catch (err) {
    throw err;
  }
};

export const createPlayerLoginLog = async (data: IPlayerLoginLog) => {
  try {
    const playerLog = PlayerLoginLog.build(data);
    return await playerLog.save();
  } catch (error) {
    throw error;
  }
};

export const getPlayerLoginLog = async (filter = {}) => {
  try {
    return await PlayerLoginLog.find(filter);
  } catch (error) {
    throw error;
  }
};

export const destroyPlayerLoginLog = async (filter = {}) => {
  try {
    return await PlayerLoginLog.deleteMany(filter);
  } catch (error) {
    throw error;
  }
};

export const getPlayerLoginSince = async (playerId: Types.ObjectId, latSpinDate: string) => {
  try {
    return await PlayerLoginLog.aggregate([
      // Match logs within the past 7 days
      {
        $match: {
          playerId,
          createdAt: {
            $gte: new Date(latSpinDate),
          },
        },
      },
      // Group by playerId and login date
      {
        $group: {
          _id: { playerId: '$playerId', date: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } } },
        },
      },
      // Group by playerId and collect all login dates
      {
        $group: {
          _id: '$_id.playerId',
          loginDates: { $addToSet: '$_id.date' },
        },
      },
      // Add a field with the count of unique login dates
      {
        $project: {
          _id: 1,
          loginDates: 1,
          count: { $size: '$loginDates' },
        },
      },
    ]);
  } catch (error) {
    throw error;
  }
};

export const updatePlayerCryptoBalance = async (
  id: Types.ObjectId,
  cryptoBalance: number,
  session?: ClientSession,
): Promise<PlayerDoc> => {
  try {
    return (await Player.findByIdAndUpdate(id, { cryptoBalance }, { new: true, session })) as unknown as PlayerDoc;
  } catch (error) {
    throw error;
  }
};

export const createCryptoTransaction = async (data: ICryptoTransaction, session?: ClientSession) => {
  try {
    // if (data.adminId) {
    //   await Admin.findByIdAndUpdate(
    //     data.adminId,
    //     {
    //       $inc: {
    //         totalCryptoRecharged: data.transactionType == TransactionType.recharge ? data.transactionAmount : 0,
    //         totalCryptoRedeemed: data.transactionType == TransactionType.redeem ? data.transactionAmount : 0,
    //         cryptoBalance:
    //           data.transactionType == TransactionType.redeem ? -data.transactionAmount : data.transactionAmount,
    //       },
    //     },
    //     { session },
    //   );
    // }
    const trx = CryptoTransaction.build(data);
    return await trx.save({ session });
  } catch (error) {
    throw error;
  }
};

export const findCryptoTransactionById = async (id: Types.ObjectId): Promise<CryptoTransactionDoc> => {
  try {
    return (await CryptoTransaction.findById(id)) as unknown as CryptoTransactionDoc;
  } catch (error) {
    throw error;
  }
};

export const updateCryptoTransaction = async (
  id: Types.ObjectId,
  data: ICryptoTransaction,
  session: ClientSession,
): Promise<CryptoTransactionDoc | null> => {
  try {
    return await CryptoTransaction.findByIdAndUpdate(id, data, { new: true, session });
  } catch (error) {
    throw error;
  }
};

export const createPlayerXp = async (data: IPlayerXp, session?: ClientSession) => {
  try {
    const playerXp = PlayerXp.build(data);
    return await playerXp.save({ session });
  } catch (error) {
    throw error;
  }
};

export const updatePlayerXp = async (playerId: Types.ObjectId, data: Partial<IPlayerXp>, session?: ClientSession) => {
  try {
    return await PlayerXp.updateMany({ playerId }, data);
  } catch (error) {
    throw error;
  }
};

export const redeemPlayerXp = async (playerId: Types.ObjectId, session?: ClientSession) => {
  try {
    return await PlayerXp.updateMany({ playerId }, { isUsed: true, status: PlayerXpStatus.used });
  } catch (error) {
    throw error;
  }
};

export const listPlayerXpLeader = async (filter?: object, sort?: Sort[], pagination?: PaginationType) => {
  try {
    filter = filter || {};
    sort = [{ totalXp: -1 }];
    pagination = pagination || { limit: 20, offset: 0 };
    return await PlayerXp.aggregate([
      {
        $match: filter,
      },
      {
        $lookup: {
          from: 'players',
          localField: 'playerId',
          foreignField: '_id',
          as: 'player',
        },
      },
      {
        $unwind: {
          path: '$player',
          preserveNullAndEmptyArrays: false,
        },
      },
      {
        $match: {
          'player.isGuest': { $nin: [true] },
        },
      },
      {
        $group: {
          _id: '$playerId',
          totalXp: { $sum: { $toDouble: '$transactionXp' } },
          playerName: { $first: '$player.username' },
        },
      },
      {
        $project: {
          _id: 1,
          playerName: 1,
          totalXp: 1,
        },
      },
      {
        $limit: pagination.limit,
      },
      {
        $skip: pagination.offset,
      },
      {
        $sort: Object.assign({}, ...sort),
      },
    ]);
  } catch (err) {
    throw err;
  }
};

export const getPlayerXpById = async (
  playerId: Types.ObjectId,
  filter?: object,
  session?: ClientSession,
): Promise<{ _id: Types.ObjectId; totalXp: Types.Decimal128 }> => {
  filter = filter || {};
  const result = await PlayerXp.aggregate(
    [
      {
        $match: {
          playerId,
          status: 'active',
          ...filter,
        },
      },
      {
        $group: {
          _id: '$playerId',
          totalXp: { $sum: '$transactionXp' },
        },
      },
    ],
    { session },
  );

  return result.length > 0 ? result[0] : { _id: playerId, totalXp: 0 };
};

export const getPlayerXp = async (filter?: object, sort?: Sort[], pagination?: PaginationType) => {
  filter = filter || {};
  sort = [{ createdAt: -1 }];
  pagination = pagination || { limit: 20, offset: 0 };

  return PlayerXp.aggregate([
    {
      $match: filter,
    },
    {
      $project: {
        _id: 1,
        playerId: 1,
        xpBefore: 1,
        transactionXp: { $toDouble: '$transactionXp' },
        xpAfter: 1,
        source: 1,
        isUsed: 1,
        status: 1,
        createdAt: 1,
      },
    },
    {
      $limit: pagination.limit,
    },
    {
      $skip: pagination.offset,
    },
    {
      $sort: Object.assign({}, ...sort),
    },
  ]);
};

export const getPlayerXpByType = async (filter?: object, sort?: Sort[]) => {
  filter = filter || {};
  sort = [{ totalXp: -1 }];

  return PlayerXp.aggregate([
    {
      $match: filter,
    },
    {
      $group: {
        _id: {
          playerId: '$playerId',
          source: '$source',
        },
        totalXp: { $sum: '$transactionXp' },
        source: { $first: '$source' },
      },
    },
    {
      $sort: Object.assign({}, ...sort),
    },
  ]);
};

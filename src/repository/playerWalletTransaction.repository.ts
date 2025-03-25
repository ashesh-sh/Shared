import { ClientSession, ObjectId, Types } from 'mongoose';
import { IPlayerWalletTransaction, PaginationType, Sort, WalletTransactionStatus } from '../types';
import { PlayerWalletTransaction } from '../models';
import { queryAggregator } from '../utility/queryAggregator';

export const createPlayerWalletTransaction = async (data: IPlayerWalletTransaction, session: ClientSession) => {
  try {
    const walletTransaction = PlayerWalletTransaction.build(data);
    return await walletTransaction.save({ session });
  } catch (error) {
    throw error;
  }
};

export const getPlayerPendingTransactions = async (transactionType: string) => {
  return PlayerWalletTransaction.find({ status: WalletTransactionStatus.PENDING, transactionType });
};

export const getEachPlayerPendingCryptoTransaction = async (userId: Types.ObjectId, transactionType: string) => {
  return PlayerWalletTransaction.findOne({
    playerId: userId,
    transactionType,
    status: WalletTransactionStatus.PENDING,
  });
};

export const updatePlayerTransaction = async (
  id: Types.ObjectId,
  data: Partial<IPlayerWalletTransaction>,
  session?: ClientSession,
) => {
  return await PlayerWalletTransaction.findByIdAndUpdate(id, data, { new: true, session }).exec();
};

export const getPlayerWalletTxnById = async (_id: Types.ObjectId) => {
  return PlayerWalletTransaction.findById(_id);
};

export const listPlayerWalletTxn = async (
  searchText?: string,
  filter?: object,
  pagination?: PaginationType,
  sort?: Sort[],
) => {
  filter = filter || {};
  sort = sort || [{ createdAt: -1 }];
  const baseQuery = PlayerWalletTransaction.aggregate([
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
        preserveNullAndEmptyArrays: true,
      },
    },
    {
      $lookup: {
        from: 'admins',
        localField: 'adminId',
        foreignField: '_id',
        as: 'admin',
      },
    },
    {
      $unwind: {
        path: '$admin',
        preserveNullAndEmptyArrays: true,
      },
    },
    {
      $match: filter,
    },
    {
      $project: {
        _id: 1,
        transactionType: 1,
        initialAmount: 1,
        totalOutComeAmount: 1,
        payableToken: 1,
        transactionStatus: 1,
        payableAmount: { $toDouble: '$payableAmount' },
        remark: 1,
        createdAt: 1,
        status: 1,
        player: {
          _id: '$player._id',
          username: '$player.username',
        },
        admin: {
          _id: '$admin._id',
          username: '$admin.username',
          accountType: '$admin.accountType',
        },
      },
    },
    {
      $sort: Object.assign({}, ...sort),
    },
  ]);

  return await queryAggregator(PlayerWalletTransaction, baseQuery, pagination);
};

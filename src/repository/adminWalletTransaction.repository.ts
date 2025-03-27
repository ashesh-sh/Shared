import { ClientSession, Types } from 'mongoose';
import { IAdminWalletTransaction, TransactionStatus } from '../types';
import { AdminWalletTransaction, PlayerWalletTransaction } from '../models';

export const createAdminWalletTransaction = async (data: IAdminWalletTransaction, session: ClientSession) => {
  try {
    const walletTransaction = AdminWalletTransaction.build(data);
    return await walletTransaction.save({ session });
  } catch (error) {
    throw error;
  }
};

export const getAdminPendingTransactions = async (transactionType: string) => {
  return await AdminWalletTransaction.find({ status: TransactionStatus.PENDING, transactionType });
};
export const getEachAdminPendingTransactions = async (userId: Types.ObjectId, transactionType: string) => {
  return await AdminWalletTransaction.findOne({ senderId: userId, transactionType, status: TransactionStatus.PENDING });
};
export const updateAdminTransaction = async (data: IAdminWalletTransaction) => {
  return await AdminWalletTransaction.findByIdAndUpdate(data._id, data).exec();
};
export const fetchAdminTransactions = async (userAddress: string) => {
  return await AdminWalletTransaction.find({ address: userAddress }).exec();
};

export const getAdminPlayerWalletTransaction = async (adminId: Types.ObjectId) => {
  return await PlayerWalletTransaction.aggregate([
    {
      $match: {
        adminId: adminId,
      },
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
      $unwind: '$players',
    },
    {
      $addFields: {
        playerName: '$players.username',
      },
    },
    {
      $sort: {
        createdAt: -1,
      },
    },
  ]);
};
export const getAdminWalletTransaction = async (adminId: Types.ObjectId) => {
  return await AdminWalletTransaction.aggregate([
    {
      $match: {
        senderId: adminId,
      },
    },
    {
      $sort: {
        createdAt: -1,
      },
    },
  ]);
};

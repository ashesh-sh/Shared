import { ClientSession, ObjectId, Types } from 'mongoose';
import {  IPlayerWalletTransaction, WalletTransactionStatus } from '../types';
import { PlayerWalletTransaction } from '../models';

export const createPlayerWalletTransaction = async (data: IPlayerWalletTransaction, session: ClientSession) => {
  try {
    const walletTransaction = PlayerWalletTransaction.build(data);
    return await walletTransaction.save({ session });
  } catch (error) {
    throw error;
  }
};

export const getPlayerPendingTransactions = async (transactionType: string) => {
  return await PlayerWalletTransaction.find({status: WalletTransactionStatus.PENDING, transactionType});
};

export const getEachPlayerPendingCryptoTransaction = async (userId: Types.ObjectId, transactionType: string) => {
  return await PlayerWalletTransaction.findOne({playerId: userId, transactionType, status: WalletTransactionStatus.PENDING})
}

export const updatePlayerTransaction = async (data: IPlayerWalletTransaction) => {
  return await PlayerWalletTransaction.findByIdAndUpdate(data._id, data).exec();
};
export const fetchPlayerTransactions = async (userAddress: string) => {
  return await PlayerWalletTransaction.find({ address: userAddress }).exec();
};

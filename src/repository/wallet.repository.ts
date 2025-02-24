import { IWallet } from '../types';
import { ClientSession, Types } from 'mongoose';
import { Wallet } from '../models';

export const createWallet = async (data: IWallet, session?: ClientSession) => {
  try {
    const wallet = Wallet.build(data);
    return await wallet.save({ session });
  } catch (error) {
    throw error;
  }
};

export const getUserWallet = async (userId: Types.ObjectId, userType: string) => {
  try {
    return await Wallet.findOne({ userId, userType });
  } catch (error) {
    throw error;
  }
};

export const updateWalletBalance = async (userId: Types.ObjectId, userType: string, amount: number) => {
  try {
    return await Wallet.updateOne({userId, userType}, {
      $inc: {
        balance: amount
      }
    })
  } catch (error) {
    throw error
  }
}
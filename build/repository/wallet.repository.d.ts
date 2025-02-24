import { IWallet } from '../types';
import { ClientSession, Types } from 'mongoose';
export declare const createWallet: (data: IWallet, session?: ClientSession) => Promise<import("../models").WalletDoc>;
export declare const getUserWallet: (userId: Types.ObjectId, userType: string) => Promise<(import("mongoose").Document<unknown, {}, import("../models").WalletDoc> & import("../models").WalletDoc & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}) | null>;
export declare const updateWalletBalance: (userId: Types.ObjectId, userType: string, amount: number) => Promise<import("mongoose").UpdateWriteOpResult>;

import { ClientSession, Types } from 'mongoose';
import { IPlayerWalletTransaction } from '../types';
export declare const createPlayerWalletTransaction: (data: IPlayerWalletTransaction, session: ClientSession) => Promise<import("../models").PlayerWalletTransactionDoc>;
export declare const getPlayerPendingTransactions: (transactionType: string) => Promise<(import("mongoose").Document<unknown, {}, import("../models").PlayerWalletTransactionDoc> & import("../models").PlayerWalletTransactionDoc & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
})[]>;
export declare const getEachPlayerPendingCryptoTransaction: (userId: Types.ObjectId, transactionType: string) => Promise<(import("mongoose").Document<unknown, {}, import("../models").PlayerWalletTransactionDoc> & import("../models").PlayerWalletTransactionDoc & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}) | null>;
export declare const updatePlayerTransaction: (data: IPlayerWalletTransaction) => Promise<(import("mongoose").Document<unknown, {}, import("../models").PlayerWalletTransactionDoc> & import("../models").PlayerWalletTransactionDoc & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}) | null>;
export declare const fetchPlayerTransactions: (userAddress: string) => Promise<(import("mongoose").Document<unknown, {}, import("../models").PlayerWalletTransactionDoc> & import("../models").PlayerWalletTransactionDoc & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
})[]>;

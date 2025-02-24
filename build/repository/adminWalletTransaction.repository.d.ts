import { ClientSession, Types } from 'mongoose';
import { IAdminWalletTransaction } from '../types';
export declare const createAdminWalletTransaction: (data: IAdminWalletTransaction, session: ClientSession) => Promise<import("../models").AdminWalletTransactionDoc>;
export declare const getAdminPendingTransactions: (transactionType: string) => Promise<(import("mongoose").Document<unknown, {}, import("../models").AdminWalletTransactionDoc> & import("../models").AdminWalletTransactionDoc & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
})[]>;
export declare const getEachAdminPendingTransactions: (userId: Types.ObjectId, transactionType: string) => Promise<(import("mongoose").Document<unknown, {}, import("../models").AdminWalletTransactionDoc> & import("../models").AdminWalletTransactionDoc & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}) | null>;
export declare const updateAdminTransaction: (data: IAdminWalletTransaction) => Promise<(import("mongoose").Document<unknown, {}, import("../models").AdminWalletTransactionDoc> & import("../models").AdminWalletTransactionDoc & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}) | null>;
export declare const fetchAdminTransactions: (userAddress: string) => Promise<(import("mongoose").Document<unknown, {}, import("../models").AdminWalletTransactionDoc> & import("../models").AdminWalletTransactionDoc & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
})[]>;
export declare const getAdminPlayerWalletTransaction: (adminId: Types.ObjectId) => Promise<any[]>;
export declare const getAdminWalletTransaction: (adminId: Types.ObjectId) => Promise<any[]>;

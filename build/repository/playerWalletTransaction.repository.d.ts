import { ClientSession, Types } from 'mongoose';
import { IPlayerWalletTransaction, PaginationType, Sort } from '../types';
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
export declare const updatePlayerTransaction: (id: Types.ObjectId, data: Partial<IPlayerWalletTransaction>, session?: ClientSession) => Promise<(import("mongoose").Document<unknown, {}, import("../models").PlayerWalletTransactionDoc> & import("../models").PlayerWalletTransactionDoc & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}) | null>;
export declare const getPlayerWalletTxnById: (_id: Types.ObjectId) => Promise<(import("mongoose").Document<unknown, {}, import("../models").PlayerWalletTransactionDoc> & import("../models").PlayerWalletTransactionDoc & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}) | null>;
export declare const listPlayerWalletTxn: (filter?: object, pagination?: PaginationType, sort?: Sort[]) => Promise<{
    rows: any;
    count: any;
}>;

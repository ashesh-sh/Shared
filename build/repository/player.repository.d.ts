import { ClientSession, Types } from 'mongoose';
import { AdminDoc, CryptoTransactionDoc, PlayerDoc } from '../models';
import { ICryptoTransaction, IPlayer, IPlayerLoginLog, IPlayerTransaction, IPlayerXp, PaginationType, Sort } from '../types';
export declare const findPlayerById: (id: Types.ObjectId) => import("mongoose").Query<(import("mongoose").Document<unknown, {}, PlayerDoc> & PlayerDoc & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}) | null, import("mongoose").Document<unknown, {}, PlayerDoc> & PlayerDoc & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}, {}, PlayerDoc, "findOne", {}>;
export declare const updatePlayerBalance: (id: Types.ObjectId, balance: number, session?: ClientSession) => Promise<PlayerDoc>;
export declare const updatePlayer: (id: Types.ObjectId, data: Partial<IPlayer>) => Promise<PlayerDoc | undefined>;
export declare const createPlayer: (data: IPlayer, session: ClientSession) => Promise<PlayerDoc>;
export declare const findPlayerWithSettingsManager: (id: Types.ObjectId) => import("mongoose").Aggregate<any[]>;
export declare const findPlayerByUsername: (username: string) => import("mongoose").Query<(import("mongoose").Document<unknown, {}, PlayerDoc> & PlayerDoc & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}) | null, import("mongoose").Document<unknown, {}, PlayerDoc> & PlayerDoc & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}, {}, PlayerDoc, "findOne", {}>;
export declare const findPlayerByEmail: (email: string) => import("mongoose").Query<(import("mongoose").Document<unknown, {}, PlayerDoc> & PlayerDoc & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}) | null, import("mongoose").Document<unknown, {}, PlayerDoc> & PlayerDoc & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}, {}, PlayerDoc, "findOne", {}>;
export declare const findPlayerByPhoneNumber: (phoneNumber: string, countryCode: string) => import("mongoose").Query<(import("mongoose").Document<unknown, {}, PlayerDoc> & PlayerDoc & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}) | null, import("mongoose").Document<unknown, {}, PlayerDoc> & PlayerDoc & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}, {}, PlayerDoc, "findOne", {}>;
export declare const createPlayerTransaction: (data: IPlayerTransaction, session?: ClientSession) => Promise<import("../models").PlayerTransactionDoc>;
export declare const getAveragePlayerTransaction: (id: Types.ObjectId) => Promise<any[]>;
export declare const updatePlayerPassword: (id: Types.ObjectId, password: string) => Promise<PlayerDoc>;
export declare const listPlayers: (filter?: object, pagination?: PaginationType, sort?: Sort[]) => Promise<{
    rows: any;
    count: any;
}>;
export declare const updatePlayerLastLogin: (id: Types.ObjectId) => Promise<AdminDoc | null>;
export declare const togglePlayerStatus: (id: Types.ObjectId, status: boolean) => Promise<(import("mongoose").Document<unknown, {}, PlayerDoc> & PlayerDoc & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}) | null>;
export declare const findPlayerByDeviceId: (deviceId: string) => Promise<PlayerDoc | null>;
export declare const createPlayerLoginLog: (data: IPlayerLoginLog) => Promise<import("../models").PlayerLoginLogDoc>;
export declare const getPlayerLoginLog: (filter?: {}) => Promise<(import("mongoose").Document<unknown, {}, import("../models").PlayerLoginLogDoc> & import("../models").PlayerLoginLogDoc & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
})[]>;
export declare const destroyPlayerLoginLog: (filter?: {}) => Promise<import("mongodb").DeleteResult>;
export declare const getPlayerLoginSince: (playerId: Types.ObjectId, latSpinDate: string) => Promise<any[]>;
export declare const updatePlayerCryptoBalance: (id: Types.ObjectId, cryptoBalance: number, session?: ClientSession) => Promise<PlayerDoc>;
export declare const createCryptoTransaction: (data: ICryptoTransaction, session?: ClientSession) => Promise<CryptoTransactionDoc>;
export declare const findCryptoTransactionById: (id: Types.ObjectId) => Promise<CryptoTransactionDoc>;
export declare const updateCryptoTransaction: (id: Types.ObjectId, data: ICryptoTransaction, session: ClientSession) => Promise<CryptoTransactionDoc | null>;
export declare const createPlayerXp: (data: IPlayerXp, session?: ClientSession) => Promise<import("../models").PlayerXpDoc>;
export declare const updatePlayerXp: (playerId: Types.ObjectId, data: Partial<IPlayerXp>, session?: ClientSession) => Promise<import("mongoose").UpdateWriteOpResult>;
export declare const redeemPlayerXp: (playerId: Types.ObjectId, session?: ClientSession) => Promise<import("mongoose").UpdateWriteOpResult>;
export declare const listPlayerXpLeader: (filter?: object, sort?: Sort[], pagination?: PaginationType) => Promise<any[]>;
export declare const getPlayerXpById: (playerId: Types.ObjectId, filter?: object, session?: ClientSession) => Promise<{
    _id: Types.ObjectId;
    totalXp: Types.Decimal128;
}>;
export declare const getPlayerXp: (filter?: object, sort?: Sort[], pagination?: PaginationType) => Promise<any[]>;
export declare const getPlayerXpByType: (filter?: object, sort?: Sort[]) => Promise<any[]>;

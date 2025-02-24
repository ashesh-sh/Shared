import { IActiveGamePlay, IFavourite, IGame, IGameTransaction, IJackpotMachineRecord, IPlatformVersion, ISlotFreeBonus, ISpinTime, IStoreGame, PaginationType, Sort, SpinType } from '../types';
import { GameDoc, SlotFreeBonusDoc } from '../models';
import { Types, ClientSession } from 'mongoose';
export declare const createGame: (data: IGame) => Promise<GameDoc>;
export declare const updateGame: (id: Types.ObjectId, data: Partial<IGame>) => Promise<GameDoc>;
export declare const findGameById: (id: Types.ObjectId) => Promise<GameDoc>;
export declare const findGameBySlug: (slug: string) => Promise<GameDoc>;
export declare const createGameTransaction: (data: IGameTransaction) => Promise<import("../models").GameTransactionDoc>;
export declare const updateActiveGamePlay: (data: IActiveGamePlay) => Promise<(import("mongoose").Document<unknown, {}, import("../models").ActiveGamePlayDoc> & import("../models").ActiveGamePlayDoc & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}) | null>;
export declare const getActiveGamePlay: (playerId: Types.ObjectId) => Promise<(import("mongoose").Document<unknown, {}, import("../models").ActiveGamePlayDoc> & import("../models").ActiveGamePlayDoc & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}) | null>;
export declare const getGameById: (gameId: Types.ObjectId) => Promise<(import("mongoose").Document<unknown, {}, GameDoc> & GameDoc & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}) | null>;
export declare const createFreeGame: (data: ISlotFreeBonus) => Promise<SlotFreeBonusDoc>;
export declare const updateFreeGame: (id: Types.ObjectId, data: Partial<ISlotFreeBonus>) => Promise<SlotFreeBonusDoc>;
export declare const getFreeGame: (freeTransactionId: Types.ObjectId) => Promise<SlotFreeBonusDoc>;
export declare const listAllGames: (defaultProjection: {
    [key: string]: number;
}, searchText?: string, pagination?: PaginationType) => Promise<{
    rows: any;
    count: any;
}>;
export declare const listAllGamesForPlayer: (playerId: Types.ObjectId, sort?: Sort[]) => Promise<any[]>;
export declare const toggleFavoriteGame: (data: IFavourite) => Promise<import("mongoose").Document<unknown, {}, import("../models").FavouriteDoc> & import("../models").FavouriteDoc & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}>;
export declare const toggleGameStatus: (id: Types.ObjectId, status: boolean) => Promise<(import("mongoose").Document<unknown, {}, GameDoc> & GameDoc & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}) | null>;
export declare const toggleHotGame: (id: Types.ObjectId, isHot: boolean) => Promise<(import("mongoose").Document<unknown, {}, GameDoc> & GameDoc & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}) | null>;
export declare const toggleNewGame: (id: Types.ObjectId, newGame: boolean) => Promise<(import("mongoose").Document<unknown, {}, GameDoc> & GameDoc & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}) | null>;
export declare const updateGameVersion: (data: IPlatformVersion) => Promise<import("mongoose").UpdateWriteOpResult>;
export declare const getSpin: (id: Types.ObjectId, spinType: SpinType) => Promise<(import("mongoose").Document<unknown, {}, import("../models").SpinTimeDoc> & import("../models").SpinTimeDoc & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}) | null>;
export declare const updateSpin: (data: Partial<ISpinTime>) => Promise<import("mongoose").Document<unknown, {}, import("../models").SpinTimeDoc> & import("../models").SpinTimeDoc & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}>;
export declare const getGameVersion: () => Promise<(import("mongoose").Document<unknown, {}, import("../models").PlatformVersionDoc> & import("../models").PlatformVersionDoc & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}) | null>;
export declare const createStoreGame: (data: IStoreGame[], session?: ClientSession) => Promise<import("mongoose").MergeType<import("mongoose").Document<unknown, {}, import("../models").StoreGameDoc> & import("../models").StoreGameDoc & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}, Omit<IStoreGame[], "_id">>[]>;
export declare const listStoreGame: (filter?: object, pagination?: PaginationType, sort?: Sort[]) => Promise<any[]>;
export declare const updateStoreGame: (gameIds: Types.ObjectId[], status: boolean, storeIds?: Types.ObjectId[]) => Promise<import("mongoose").UpdateWriteOpResult>;
export declare const getStoreGame: (storeId: Types.ObjectId, gameId: Types.ObjectId, status: boolean) => Promise<(import("mongoose").Document<unknown, {}, import("../models").StoreGameDoc> & import("../models").StoreGameDoc & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}) | null>;
export declare const createJackpotMachineRecords: (data: IJackpotMachineRecord) => Promise<import("../models").JackpotMachineDoc>;
export declare const getJackpotMachineRecord: (playerId: Types.ObjectId) => Promise<(import("mongoose").Document<unknown, {}, import("../models").JackpotMachineDoc> & import("../models").JackpotMachineDoc & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}) | null>;
export declare const updateJackpotMachineRecord: (_id: Types.ObjectId, playerId: Types.ObjectId, session: ClientSession) => Promise<import("mongoose").UpdateWriteOpResult>;

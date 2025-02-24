import { Types } from 'mongoose';
import { IGameAsset } from '../types';
export declare const createGameAsset: (data: IGameAsset) => Promise<IGameAsset>;
export declare const getAssetByGameId: (gameId: string) => Promise<IGameAsset | null>;
export declare const getAsset: (data: Partial<IGameAsset>) => Promise<(import("mongoose").Document<unknown, {}, import("../models").GameAssetDoc> & import("../models").GameAssetDoc & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}) | null>;
export declare const updateAsset: (id: Types.ObjectId, data: Partial<IGameAsset>) => Promise<(import("mongoose").Document<unknown, {}, import("../models").GameAssetDoc> & import("../models").GameAssetDoc & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}) | null>;
export declare const getAssetById: (id: Types.ObjectId) => Promise<(import("mongoose").Document<unknown, {}, import("../models").GameAssetDoc> & import("../models").GameAssetDoc & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}) | null>;

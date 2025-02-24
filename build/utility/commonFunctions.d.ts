import { Types } from 'mongoose';
export declare const weightedRandom: <T>(items: T[], inputWeights: number[]) => T;
export declare const selectRandomFromArray: <T>(array: T[]) => T;
export declare const randomBetweenTwoNumbers: (min: number, max: number) => number;
export declare const getNumberOfRandomFromList: (list: number[], numberOfItems: number) => any[];
export declare function transposeMatrix(matrix: number[][]): number[][];
export declare const getWinableAmount: (playerId: Types.ObjectId, adminId: Types.ObjectId, balance: number) => Promise<number>;
export declare const getLatestPlayerRecharge: (playerId: Types.ObjectId) => Promise<(import("mongoose").Document<unknown, {}, import("../models").PlayerTransactionDoc> & import("../models").PlayerTransactionDoc & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}) | null>;
export declare const getChangeableWeight: (playerIdObject: Types.ObjectId) => Promise<boolean>;

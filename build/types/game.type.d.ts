import { Types } from 'mongoose';
export interface IGame {
    name: string;
    description?: string;
    played?: number;
    isHot?: boolean;
    newGame?: boolean;
    slug: string;
    status?: boolean;
    isDeleted?: boolean;
    order?: number;
    developmentStatus?: DevelopmentStatus;
    multiplierWeightsJSON?: {
        [key: string]: number;
    };
    createdBy?: Types.ObjectId;
    updatedBy?: Types.ObjectId;
    createdAt?: Date;
    updatedAt?: Date;
}
export declare enum DevelopmentStatus {
    development = "development",
    beta = "beta",
    released = "released"
}
export interface IGameAsset {
    gameId: Types.ObjectId;
    platform: GamePlatform;
    version?: number;
    path: string;
    language: Language;
    createdBy?: Types.ObjectId;
    updatedBy?: Types.ObjectId;
}
export interface IFavourite {
    gameId: Types.ObjectId;
    playerId: Types.ObjectId;
    status: boolean;
}
export declare enum GamePlatform {
    ios = "ios",
    android = "android",
    webGl = "webGl",
    linux = "linux",
    windows = "windows"
}
export interface IActiveGamePlay {
    playerId: Types.ObjectId;
    gameId: Types.ObjectId;
    maxWin?: number;
}
export interface IGameTransaction {
    playerId: Types.ObjectId;
    gameId: Types.ObjectId;
    spent?: number;
    won?: number;
    balanceBefore?: number;
    balanceAfter?: number;
    adminId?: Types.ObjectId;
    payload?: string;
    createdAt?: Date;
    updatedAt?: Date;
}
export interface ISlotFreeBonus {
    playerId: Types.ObjectId;
    gameId: Types.ObjectId;
    totalSpin?: number;
    remainingSpin?: number;
    startBalance?: number;
    wonAmount?: number;
    priceUsed?: number;
    maxWinAmount?: number;
    noOfWinRound?: number;
    multiplier?: number;
    freeRoundWin?: {
        [key: string]: number;
    } | object;
}
export declare enum Language {
    english = "english",
    spanish = "spanish",
    french = "french",
    german = "german"
}
export interface ISpinTime {
    playerId: string;
    spinType: SpinType;
    status?: boolean;
    renewOn: Date;
    lastSpunAt: Date;
}
export declare enum SpinType {
    daily = "daily",
    weekly = "weekly",
    hourly = "hourly"
}
export interface ISpinWheelRecord {
    playerId: string;
    spinType: SpinType;
    date?: Date;
    spent?: number;
    won?: number;
    balanceBefore?: number;
    balanceAfter?: number;
}
export interface RandomChoice {
    totalWon: number;
    symbol: string;
    value: number;
}
export interface ICombination {
    [key: string]: {
        animationIndexes: number[];
        prize: number;
        lineNumber?: number;
    };
}
export interface IGameResponse {
    updatedBalance: number;
    prize: number;
    combination: ICombination;
    isFree?: boolean;
    isBonus?: boolean;
    itemIndexes: number[][];
    priceUsed: number;
    freeTransactionId?: string;
    remainingSpin?: number;
    bonusWins?: number[];
    unlockedRows?: number;
    remainingToUnlock?: number[];
}
export interface IGameRequest {
    gameId: string;
    betAmount: number;
    isHighStake?: boolean;
}
export interface IFreeGameRequest {
    freeTransactionId: string;
}
export interface IStoreGame {
    gameId: Types.ObjectId;
    storeId: Types.ObjectId;
    status: boolean;
}
export interface IJackpotMachineRecord {
    playerId: Types.ObjectId;
    gameId: Types.ObjectId;
    betAmount: number;
    wonAmount: number;
    hasTaken: boolean;
    bet: {
        [key: string]: number;
    };
}

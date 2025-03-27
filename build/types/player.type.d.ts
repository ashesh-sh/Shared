import { Types } from 'mongoose';
import { TransactionType } from './admin.type';
export interface IPlayer {
    name?: string;
    username: string;
    password: string;
    email?: string;
    confirmPassword?: string;
    phoneNumber?: string;
    countryCode?: string;
    status?: boolean;
    isDeleted?: boolean;
    balance?: number;
    cryptoBalance?: Types.Decimal128;
    regSource: PlayerRegSource;
    won?: number;
    spent?: number;
    totalWon?: number;
    totalSpent?: number;
    bonusAmount?: number;
    grandJPWon?: number;
    grandJPWonCount?: number;
    miniJPWon?: number;
    miniJPWonCount?: number;
    generalWon?: number;
    generalWonCount?: number;
    isOnline?: boolean;
    isPlaying?: boolean;
    socketId?: string;
    settingId: Types.ObjectId;
    lastLogin?: Date;
    createdBy?: Types.ObjectId;
    updatedBy?: Types.ObjectId;
    createdAt?: Date;
    updatedAt?: Date;
    isGuest?: boolean;
    deviceIds?: string[];
}
export interface IPlayerTransaction {
    adminId?: Types.ObjectId;
    playerId?: Types.ObjectId;
    transactionType: TransactionType;
    balanceBefore: number;
    transactionAmount: number;
    balanceAfter: number;
    ipAddress?: string;
    income?: number;
    remark?: string;
    createdAt?: Date;
    updatedAt?: Date;
}
export interface IPlayerRecharge {
    playerId: Types.ObjectId;
    rechargeAmount: number;
    remark?: string;
    token?: string;
}
export interface IPlayerRedeem {
    playerId: Types.ObjectId;
    redeemAmount: number;
    address?: string;
    currency?: string;
    remark?: string;
    token?: string;
}
export interface IPlayerLoginLog {
    playerId: Types.ObjectId;
    ipAddress?: string;
    deviceType?: string;
    deviceModel?: string;
    deviceOs?: string;
    deviceOsVersion?: string;
    browser?: string;
    browserVersion?: string;
}
export declare enum PlayerRegSource {
    direct = "direct",
    affiliate = "affiliate",
    guest = "guest"
}
export declare enum TransactionStatus {
    PENDING = "pending",
    COMPLETED = "completed",
    FAILED = "failed",
    COLLECTED = "collected"
}
export interface ICryptoTransaction {
    adminId?: Types.ObjectId;
    playerId?: Types.ObjectId;
    balanceBefore?: Types.Decimal128;
    transactionAmount: Types.Decimal128;
    balanceAfter?: Types.Decimal128;
    totalOutComeAmount?: Types.Decimal128;
    payableAmount?: Types.Decimal128;
    payableToken?: string;
    transactionStatus: TransactionStatus;
    token: string;
    qrUrl: string;
    transactionType: TransactionType;
    target: CryptoTarget;
    remark?: string;
}
export interface IPlayerXp {
    playerId: Types.ObjectId;
    xpBefore: Types.Decimal128;
    transactionXp: Types.Decimal128;
    xpAfter: Types.Decimal128;
    source: PlayerXpSources;
    isUsed: Boolean;
    status: PlayerXpStatus;
    remark?: string;
}
export declare enum PlayerXpSources {
    Hourly = "Hourly",
    Weekly = "Weekly",
    Wager = "Wager",
    Social = "Social",
    Redeemed = "Redeemed"
}
export declare enum PlayerXpStatus {
    active = "active",
    used = "used",
    expired = "expired"
}
export declare enum CryptoTarget {
    player = "player",
    admin = "admin"
}

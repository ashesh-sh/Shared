import { Types } from 'mongoose';
export interface IAdmin {
    _id?: Types.ObjectId;
    email?: string;
    username: string;
    password: string;
    confirmPassword?: string;
    accountType: AccountType;
    code?: number;
    subscription?: boolean;
    balance?: number;
    totalRecharged?: number;
    holdBalance?: number;
    totalRedeemed?: number;
    cryptoBalance?: Types.Decimal128;
    totalCryptoRecharged?: Types.Decimal128;
    totalCryptoRedeemed?: Types.Decimal128;
    holding?: number;
    isOnline?: boolean;
    lastLogin?: Date;
    status?: boolean;
    isDeleted?: boolean;
    settingId?: Types.ObjectId;
    createdBy?: Types.ObjectId;
    updatedBy?: Types.ObjectId;
    createdAt?: Date;
    updatedAt?: Date;
}
export declare enum AccountType {
    PRIMARY_ADMIN = "PRIMARY_ADMIN",
    ADMIN = "ADMIN",
    MASTER = "MASTER",
    DISTRIBUTOR = "DISTRIBUTOR",
    SUB_DISTRIBUTOR = "SUB_DISTRIBUTOR",
    STORE = "STORE",
    CASHIER = "CASHIER",
    PLAYER = "PLAYER",
    AGENT = "AGENT"
}
export interface IAdminTransaction {
    accountId: Types.ObjectId;
    cashierId: Types.ObjectId;
    transactionType: TransactionType;
    balanceBefore: number;
    balanceAfter: number;
    transactionAmount: number;
    remark?: string;
    createdAt?: Date;
    updatedAt?: Date;
}
export declare enum TransactionType {
    recharge = "recharge",
    redeem = "redeem",
    load = "load",
    withdraw = "withdraw"
}
export interface ITrustedPartner {
    name: string;
    socialLinks?: {
        platform: string;
        url: string;
    }[];
    contactNumber?: string;
    address?: string;
    imageLink?: string;
    isActive?: boolean;
    isDeleted?: boolean;
}

import { Types } from 'mongoose';
import { TransactionStatus } from './player.type';
export interface IWallet {
    userId: Types.ObjectId;
    privateKey: string;
    publicKey: string;
    addressBase58: string;
    addressHex: string;
    userType: WalletUserType;
    balance?: number;
}
export interface IAdminWalletTransaction {
    _id?: string;
    transactionType: string;
    initialAmount: number;
    from?: string;
    to?: string;
    receiverId: string | Types.ObjectId;
    senderId: string | Types.ObjectId;
    totalOutComeAmount?: number;
    status?: TransactionStatus;
}
export interface IPlayerWalletTransaction {
    _id?: string;
    transactionType: string;
    initialAmount: number;
    from?: string;
    to?: string;
    playerId: string | Types.ObjectId;
    adminId: string | Types.ObjectId;
    totalOutComeAmount?: number;
    status?: TransactionStatus;
}
export declare enum WalletUserType {
    PLAYER = "PLAYER",
    ADMIN = "ADMIN"
}

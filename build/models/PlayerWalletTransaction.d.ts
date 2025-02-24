import { Document, Model, Types } from 'mongoose';
import { IPlayerWalletTransaction, WalletTransactionStatus } from '../types';
export interface PlayerWalletTransactionDoc extends Document {
    _id: Types.ObjectId;
    transactionType: 'Deposit' | 'Withdrawal';
    initialAmount: number;
    totalOutComeAmount?: number;
    status: WalletTransactionStatus;
    from: string;
    to: string;
    createdAt: Date;
    playerId: string | Types.ObjectId;
    adminId: string | Types.ObjectId;
    updatedAt: Date;
    transactionHash: string;
}
interface PlayerWalletTransactionModel extends Model<PlayerWalletTransactionDoc> {
    build(attrs: IPlayerWalletTransaction): PlayerWalletTransactionDoc;
}
declare const PlayerWalletTransaction: PlayerWalletTransactionModel;
export { PlayerWalletTransaction };

import { Document, Model, Types } from 'mongoose';
import { IPlayerWalletTransaction, TransactionStatus, TransactionType } from '../types';
export interface PlayerWalletTransactionDoc extends Document {
    _id: Types.ObjectId;
    transactionType: TransactionType;
    initialAmount: number;
    totalOutComeAmount?: number;
    status: TransactionStatus;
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

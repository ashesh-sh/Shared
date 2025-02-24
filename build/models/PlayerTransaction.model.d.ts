import { Document, Model, Types } from 'mongoose';
import { IPlayerTransaction, TransactionType } from '../types';
export interface PlayerTransactionDoc extends Document {
    _id: Types.ObjectId;
    adminId?: Types.ObjectId;
    playerId?: Types.ObjectId;
    transactionType: TransactionType;
    balanceBefore: number;
    transactionAmount: number;
    balanceAfter: number;
    ipAddress?: string;
    income?: number;
    remark?: string;
    createdAt: Date;
    updatedAt: Date;
}
interface PlayerTransactionModel extends Model<PlayerTransactionDoc> {
    build(attrs: IPlayerTransaction): PlayerTransactionDoc;
}
declare const PlayerTransaction: PlayerTransactionModel;
export { PlayerTransaction };

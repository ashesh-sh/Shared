import { Document, Model, Types } from 'mongoose';
import { CryptoTarget, TransactionStatus, TransactionType, ICryptoTransaction } from '../types';
export interface CryptoTransactionDoc extends Document {
    _id: Types.ObjectId;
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
    createdAt: Date;
    updatedAt: Date;
}
interface CryptoTransactionModel extends Model<CryptoTransactionDoc> {
    build(attrs: Partial<ICryptoTransaction>): CryptoTransactionDoc;
}
declare const CryptoTransaction: CryptoTransactionModel;
export { CryptoTransaction };

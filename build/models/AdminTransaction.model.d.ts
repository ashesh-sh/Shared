import { Document, Model, Types } from 'mongoose';
import { IAdminTransaction, TransactionType } from '../types';
export interface AdminTransactionDoc extends Document {
    _id: Types.ObjectId;
    accountId: Types.ObjectId;
    cashierId: Types.ObjectId;
    transactionType: TransactionType;
    balanceBefore: number;
    balanceAfter: number;
    transactionAmount: number;
    remark?: string;
    createdAt: Date;
    updatedAt: Date;
}
interface AdminTransactionModel extends Model<AdminTransactionDoc> {
    build(attrs: IAdminTransaction): AdminTransactionDoc;
}
declare const AdminTransaction: AdminTransactionModel;
export { AdminTransaction };

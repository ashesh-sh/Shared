import { Document, Model, Types } from 'mongoose';
import { IAdminWalletTransaction, TransactionStatus, TransactionType } from '../types';
export interface AdminWalletTransactionDoc extends Document {
    _id: Types.ObjectId;
    transactionType: TransactionType;
    initialAmount: number;
    totalOutComeAmount?: number;
    status: TransactionStatus;
    from: string;
    to: string;
    createdAt: Date;
    senderId: string | Types.ObjectId;
    receiverId: string | Types.ObjectId;
    updatedAt: Date;
    transactionHash: string;
}
interface AdminWalletTransactionModel extends Model<AdminWalletTransactionDoc> {
    build(attrs: IAdminWalletTransaction): AdminWalletTransactionDoc;
}
declare const AdminWalletTransaction: AdminWalletTransactionModel;
export { AdminWalletTransaction };

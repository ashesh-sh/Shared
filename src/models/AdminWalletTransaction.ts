import { Document, Model, model, Schema, Types } from 'mongoose';
import { IAdminWalletTransaction, WalletTransactionStatus } from '../types';

export interface AdminWalletTransactionDoc extends Document {
  _id: Types.ObjectId;
  transactionType: 'Deposit' | 'Withdrawal'; // Type of transaction
  initialAmount: number; // Amount involved in the transaction
  totalOutComeAmount?: number;
  status: WalletTransactionStatus;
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

const WalletTransactionSchema = new Schema<AdminWalletTransactionDoc, AdminWalletTransactionModel>(
  {
    from: {
      type: String,
    },
    to: {
      type: String,
    },
    senderId: {
      type: Schema.Types.ObjectId,
      required: true,
      ref: 'Admin',
    },
    receiverId: {
      type: Schema.Types.ObjectId,
      required: true,
      ref: 'Admin',
    },
    transactionType: {
      type: String,
      required: true,
      enum: ['Deposit', 'Withdrawal'],
    },
    initialAmount: {
      type: Number,
      required: true,
    },
    totalOutComeAmount: {
      type: Number,
      required: true,
      default: 0,
    },
    status: {
      type: String,
      required: true,
      enum: WalletTransactionStatus,
      default: WalletTransactionStatus.PENDING,
    },
    transactionHash: {
      type: String,
    },
  },
  {
    timestamps: true,
  },
);

WalletTransactionSchema.statics.build = (attrs: IAdminWalletTransaction) => {
  return new AdminWalletTransaction(attrs);
};

const AdminWalletTransaction = model<AdminWalletTransactionDoc, AdminWalletTransactionModel>(
  'AdminWalletTransaction',
  WalletTransactionSchema,
  'adminWalletTransactions',
);

export { AdminWalletTransaction };

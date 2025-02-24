import { Document, Model, model, Schema, Types } from 'mongoose';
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

const AdminTransactionSchema = new Schema<AdminTransactionDoc, AdminTransactionModel>(
  {
    accountId: {
      type: Schema.Types.ObjectId,
      required: true,
    },
    cashierId: {
      type: Schema.Types.ObjectId,
      required: true,
    },
    transactionType: {
      type: String,
      enum: TransactionType,
      required: true,
    },
    balanceBefore: {
      type: Number,
      required: true,
    },
    balanceAfter: {
      type: Number,
      required: true,
    },
    transactionAmount: {
      type: Number,
      required: true,
    },
    remark: {
      type: String,
    },
  },
  {
    timestamps: true,
  },
);

AdminTransactionSchema.statics.build = (attrs: IAdminTransaction) => {
  return new AdminTransaction(attrs);
};

const AdminTransaction = model<AdminTransactionDoc, AdminTransactionModel>(
  'AdminTransaction',
  AdminTransactionSchema,
  'adminTransactions',
);

export { AdminTransaction };

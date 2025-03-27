import { Document, Model, model, Schema, Types } from 'mongoose';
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

const cryptoTransactionSchema = new Schema<CryptoTransactionDoc, CryptoTransactionModel>(
  {
    playerId: {
      type: Schema.Types.ObjectId,
    },
    adminId: {
      type: Schema.Types.ObjectId,
    },
    transactionType: {
      type: String,
      enum: TransactionType,
      required: true,
    },
    transactionStatus: {
      type: String,
      enum: TransactionStatus,
      required: true,
    },
    target: {
      type: String,
      enum: CryptoTarget,
      required: true,
    },
    balanceBefore: {
      type: Types.Decimal128,
    },
    transactionAmount: {
      type: Types.Decimal128,
      required: true,
    },
    balanceAfter: {
      type: Types.Decimal128,
    },
    totalOutComeAmount: {
      type: Schema.Types.Decimal128,
      required: false,
    },
    payableAmount: {
      type: Schema.Types.Decimal128,
      required: false,
    },
    payableToken: {
      type: String,
      required: false,
    },
    qrUrl: {
      type: String,
    },
    remark: {
      type: String,
    },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      transform(_doc, ret) {
        ret.transactionAmount = ret.transactionAmount.toString();
      },
    },
  },
);

cryptoTransactionSchema.statics.build = (attrs: Partial<ICryptoTransaction>) => {
  return new CryptoTransaction(attrs);
};

const CryptoTransaction = model<CryptoTransactionDoc, CryptoTransactionModel>(
  'CryptoTransaction',
  cryptoTransactionSchema,
  'cryptoTransactions',
);

export { CryptoTransaction };

import { Document, Model, model, Schema, Types } from 'mongoose';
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

const PlayerTransactionSchema = new Schema<PlayerTransactionDoc, PlayerTransactionModel>(
  {
    playerId: {
      type: Schema.Types.ObjectId,
      required: true,
    },
    adminId: {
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
    transactionAmount: {
      type: Number,
      required: true,
    },
    balanceAfter: {
      type: Number,
      required: true,
    },
    ipAddress: {
      type: String,
    },
    income: {
      type: Number,
    },
    remark: {
      type: String,
    },
  },
  {
    timestamps: true,
  },
);

PlayerTransactionSchema.statics.build = (attrs: IPlayerTransaction) => {
  return new PlayerTransaction(attrs);
};

const PlayerTransaction = model<PlayerTransactionDoc, PlayerTransactionModel>(
  'PlayerTransaction',
  PlayerTransactionSchema,
  'playerTransactions',
);

export { PlayerTransaction };

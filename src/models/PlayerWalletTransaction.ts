import { Document, Model, model, Schema, Types } from 'mongoose';
import { IPlayerWalletTransaction, WalletTransactionStatus } from '../types';

export interface PlayerWalletTransactionDoc extends Document {
  _id: Types.ObjectId;
  transactionType: 'Deposit' | 'Withdrawal'; // Type of transaction
  initialAmount: number; // Amount involved in the transaction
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

const PlayerWalletTransactionSchema = new Schema<PlayerWalletTransactionDoc, PlayerWalletTransactionModel>(
  {
    from: {
      type: String,
    },
    to: {
      type: String,
    },
    playerId: {
      type: Schema.Types.ObjectId,
      required: true,
      ref: 'Player',
    },
    adminId: {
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
      default: '',
    },
  },
  {
    timestamps: true,
  },
);

PlayerWalletTransactionSchema.statics.build = (attrs: IPlayerWalletTransaction) => {
  return new PlayerWalletTransaction(attrs);
};

const PlayerWalletTransaction = model<PlayerWalletTransactionDoc, PlayerWalletTransactionModel>(
  'PlayerWalletTransaction',
  PlayerWalletTransactionSchema,
  'playerWalletTransactions',
);

export { PlayerWalletTransaction };

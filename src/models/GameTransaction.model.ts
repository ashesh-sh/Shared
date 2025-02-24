import { Document, Model, model, Schema, Types } from 'mongoose';
import { IGameTransaction } from '../types';

export interface GameTransactionDoc extends Document {
  _id: Types.ObjectId;
  gameId: Types.ObjectId;
  playerId: Types.ObjectId;
  adminId: Types.ObjectId;
  spent?: number;
  won?: number;
  balanceBefore?: number;
  balanceAfter?: number;
  payload?: Object;
  createdAt: Date;
  updatedAt: Date;
}

interface GameTransactionModel extends Model<GameTransactionDoc> {
  build(attrs: IGameTransaction): GameTransactionDoc;
}

const GameTransactionSchema = new Schema<GameTransactionDoc, GameTransactionModel>(
  {
    playerId: {
      type: Schema.Types.ObjectId,
      required: true,
    },
    gameId: {
      type: Schema.Types.ObjectId,
      required: true,
    },
    adminId: {
      type: Schema.Types.ObjectId,
    },
    spent: {
      type: Number,
    },
    won: {
      type: Number,
    },
    balanceBefore: {
      type: Number,
    },
    balanceAfter: {
      type: Number,
    },
    payload: { type: Schema.Types.Mixed },
  },
  {
    timestamps: true,
  },
);

GameTransactionSchema.statics.build = (attrs: IGameTransaction) => {
  return new GameTransaction(attrs);
};

GameTransactionSchema.index({ gameId: 1 });
GameTransactionSchema.index({ createdAt: 1 });
GameTransactionSchema.index({ playerId: 1 });
GameTransactionSchema.index({ adminId: 1 });

const GameTransaction = model<GameTransactionDoc, GameTransactionModel>(
  'GameTransaction',
  GameTransactionSchema,
  'gameTransactions',
);

export { GameTransaction };

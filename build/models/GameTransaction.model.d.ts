import { Document, Model, Types } from 'mongoose';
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
declare const GameTransaction: GameTransactionModel;
export { GameTransaction };

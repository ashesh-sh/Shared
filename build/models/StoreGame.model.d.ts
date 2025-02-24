import { Document, Model, Types } from 'mongoose';
import { IStoreGame } from '../types';
export interface StoreGameDoc extends Document {
    _id: Types.ObjectId;
    gameId: Types.ObjectId;
    storeId: Types.ObjectId;
    status: boolean;
    createdAt: Date;
    updatedAt: Date;
}
interface StoreGameModel extends Model<StoreGameDoc> {
    build(attrs: IStoreGame): StoreGameDoc;
}
declare const StoreGame: StoreGameModel;
export { StoreGame };

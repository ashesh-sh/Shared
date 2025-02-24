import { Document, Model, model, Schema, Types } from 'mongoose';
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

const StoreGameSchema = new Schema<StoreGameDoc, StoreGameModel>(
  {
    storeId: {
      type: Schema.Types.ObjectId,
      required: true,
    },
    gameId: {
      type: Schema.Types.ObjectId,
      required: true,
    },
    status: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  },
);

StoreGameSchema.statics.build = (attrs: IStoreGame) => {
  return new StoreGame(attrs);
};

const StoreGame = model<StoreGameDoc, StoreGameModel>('StoreGame', StoreGameSchema, 'storeGames');

export { StoreGame };

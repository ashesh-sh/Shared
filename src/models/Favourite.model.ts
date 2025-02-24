import { Document, Model, model, Schema, Types } from 'mongoose';
import { IFavourite } from '../types';

export interface FavouriteDoc extends Document {
  _id: Types.ObjectId;
  gameId: Types.ObjectId;
  playerId: Types.ObjectId;
  createdAt: Date;
  status: Boolean;
  updatedAt: Date;
}

interface FavouriteModel extends Model<FavouriteDoc> {
  build(attrs: IFavourite): FavouriteDoc;
}

const FavouriteSchema = new Schema<FavouriteDoc, FavouriteModel>(
  {
    playerId: {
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

FavouriteSchema.statics.build = (attrs: IFavourite) => {
  return new Favourite(attrs);
};

const Favourite = model<FavouriteDoc, FavouriteModel>('Favourite', FavouriteSchema, 'favourites');

export { Favourite };

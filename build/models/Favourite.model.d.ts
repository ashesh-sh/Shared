import { Document, Model, Types } from 'mongoose';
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
declare const Favourite: FavouriteModel;
export { Favourite };

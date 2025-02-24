import { Document, Model, Types } from 'mongoose';
import { GamePlatform, IGameAsset, Language } from '../types';
export interface GameAssetDoc extends Document {
    _id: Types.ObjectId;
    gameId: Types.ObjectId;
    platform: GamePlatform;
    version?: number;
    language: Language;
    path: string;
    createdBy?: Types.ObjectId;
    updatedBy?: Types.ObjectId;
    createdAt: Date;
    updatedAt: Date;
}
interface GameAssetModel extends Model<GameAssetDoc> {
    build(attrs: IGameAsset): GameAssetDoc;
}
declare const GameAsset: GameAssetModel;
export { GameAsset };

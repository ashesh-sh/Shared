import { Document, Model, model, Schema, Types } from 'mongoose';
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

const GameAssetSchema = new Schema<GameAssetDoc, GameAssetModel>(
  {
    gameId: {
      type: Schema.Types.ObjectId,
      required: true,
    },
    platform: {
      type: String,
      enum: GamePlatform,
    },
    path: {
      type: String,
      required: true,
    },
    version: {
      type: Number,
    },
    language: {
      type: String,
      enum: Language,
      default: Language.english,
    },
    createdBy: {
      type: Schema.Types.ObjectId,
    },
    updatedBy: {
      type: Schema.Types.ObjectId,
    },
  },
  {
    timestamps: true,
  },
);

GameAssetSchema.statics.build = (attrs: IGameAsset) => {
  return new GameAsset(attrs);
};

const GameAsset = model<GameAssetDoc, GameAssetModel>('GameAsset', GameAssetSchema, 'gameAssets');

export { GameAsset };

import { Document, Model, model, Schema, Types } from 'mongoose';
import { IGame } from '../types';
import { DevelopmentStatus } from '../types';

export interface GameDoc extends Document {
  _id: Types.ObjectId;
  name: string;
  description?: string;
  played?: number;
  slug: string;
  isHot?: boolean;
  newGame?: boolean;
  status?: boolean;
  isDeleted?: boolean;
  multiplierWeightsJSON: { [key: string]: number };
  order?: number;
  developmentStatus?: DevelopmentStatus;
  createdBy?: Types.ObjectId;
  updatedBy?: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

interface GameModel extends Model<GameDoc> {
  build(attrs: IGame): GameDoc;
}

const GameSchema = new Schema<GameDoc, GameModel>(
  {
    name: {
      type: String,
      required: true,
    },
    slug: {
      type: String,
      required: true,
    },
    description: {
      type: String,
    },
    played: {
      type: Number,
      default: 0,
    },
    isHot: {
      type: Boolean,
      default: false,
    },
    newGame: {
      type: Boolean,
      default: false,
    },
    status: {
      type: Boolean,
      default: true,
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
    order: {
      type: Number,
    },
    developmentStatus: {
      type: String,
      enum: DevelopmentStatus,
      default: DevelopmentStatus.development,
    },
    multiplierWeightsJSON: {
      type: Schema.Types.Mixed,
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

GameSchema.statics.build = (attrs: IGame) => {
  return new Game(attrs);
};

const Game = model<GameDoc, GameModel>('Game', GameSchema, 'games');

export { Game };

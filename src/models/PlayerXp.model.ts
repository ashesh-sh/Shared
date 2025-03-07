import { Document, Model, model, Schema, Types } from 'mongoose';
import { IPlayerXp } from '../index';
import { PlayerXpSources, PlayerXpStatus } from '../types';

interface PlayerXpModel extends Model<PlayerXpDoc> {
  build(attrs: IPlayerXp): PlayerXpDoc;
}

export interface PlayerXpDoc extends Document {
  _id: Types.ObjectId;
  playerId: Types.ObjectId;
  xpBefore: Types.Decimal128;
  transactionXp: Types.Decimal128;
  xpAfter: Types.Decimal128;
  source: PlayerXpSources;
  isUsed: Boolean;
  status: PlayerXpStatus;
  remark?: string;
}

const playerXpSchema = new Schema<PlayerXpDoc, PlayerXpModel>(
  {
    playerId: {
      type: Schema.Types.ObjectId,
      required: true,
    },
    xpBefore: {
      type: Schema.Types.Decimal128,
      required: true,
    },
    transactionXp: {
      type: Schema.Types.Decimal128,
      required: true,
    },
    xpAfter: {
      type: Schema.Types.Decimal128,
      required: true,
    },
    source: {
      type: String,
      enum: PlayerXpSources,
      required: true,
    },
    isUsed: {
      type: Boolean,
      default: false,
    },
    status: {
      type: String,
      enum: PlayerXpStatus,
      default: PlayerXpStatus.active,
    },
    remark: {
      type: String,
    },
  },
  {
    timestamps: true,
  },
);
playerXpSchema.statics.build = (attrs: IPlayerXp) => new PlayerXp(attrs);
const PlayerXp = model<PlayerXpDoc, PlayerXpModel>('PlayerXp', playerXpSchema, 'playerXp');

export { PlayerXp };

import { Document, Model, model, Schema, Types } from 'mongoose';
import { IActiveGamePlay } from '../types';

export interface ActiveGamePlayDoc extends Document {
  _id: Types.ObjectId;
  gameId: Types.ObjectId;
  playerId: Types.ObjectId;
  maxWin?: number;
  createdAt: Date;
  updatedAt: Date;
}

interface ActiveGamePlayModel extends Model<ActiveGamePlayDoc> {
  build(attrs: IActiveGamePlay): ActiveGamePlayDoc;
}

const ActiveGamePlaySchema = new Schema<ActiveGamePlayDoc, ActiveGamePlayModel>(
  {
    playerId: {
      type: Schema.Types.ObjectId,
      required: true,
    },
    gameId: {
      type: Schema.Types.ObjectId,
      required: true,
    },
    maxWin: {
      type: Number,
    },
  },
  {
    timestamps: true,
  },
);

ActiveGamePlaySchema.statics.build = (attrs: IActiveGamePlay) => {
  return new ActiveGamePlay(attrs);
};

const ActiveGamePlay = model<ActiveGamePlayDoc, ActiveGamePlayModel>(
  'ActiveGamePlay',
  ActiveGamePlaySchema,
  'activeGamePlay',
);

export { ActiveGamePlay };

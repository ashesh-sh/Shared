import { Document, Model, model, Schema, Types } from 'mongoose';
import { ISpinTime, SpinType } from '../types';

export interface SpinTimeDoc extends Document {
  _id: Types.ObjectId;
  playerId: Types.ObjectId;
  spinType: SpinType;
  status?: boolean;
  renewOn: Date;
  lastSpunAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

interface SpinTimeModel extends Model<SpinTimeDoc> {
  build(attrs: ISpinTime): SpinTimeDoc;
}

const SpinTimeSchema = new Schema<SpinTimeDoc, SpinTimeModel>(
  {
    playerId: {
      type: Schema.Types.ObjectId,
      required: true,
    },
    spinType: {
      type: String,
      enum: SpinType,
      required: true,
    },
    status: {
      type: Boolean,
      default: true,
    },
    renewOn: {
      type: Date,
    },
    lastSpunAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
  },
);

SpinTimeSchema.statics.build = (attrs: ISpinTime) => {
  return new SpinTime(attrs);
};

const SpinTime = model<SpinTimeDoc, SpinTimeModel>('SpinTime', SpinTimeSchema, 'spinTimes');

export { SpinTime };

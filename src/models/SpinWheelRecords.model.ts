import { Document, Model, model, Schema, Types } from 'mongoose';
import { ISpinWheelRecord } from '../types';

export interface SpinWheelRecordDoc extends Document {
  _id: Types.ObjectId;
  gameId: Types.ObjectId;
  playerId: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

interface SpinWheelRecordModel extends Model<SpinWheelRecordDoc> {
  build(attrs: ISpinWheelRecord): SpinWheelRecordDoc;
}

const SpinWheelRecordSchema = new Schema<SpinWheelRecordDoc, SpinWheelRecordModel>(
  {
    playerId: {
      type: Schema.Types.ObjectId,
      required: true,
    },
    gameId: {
      type: Schema.Types.ObjectId,
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

SpinWheelRecordSchema.statics.build = (attrs: ISpinWheelRecord) => {
  return new SpinWheelRecord(attrs);
};

const SpinWheelRecord = model<SpinWheelRecordDoc, SpinWheelRecordModel>(
  'SpinWheelRecord',
  SpinWheelRecordSchema,
  'spinWheelRecords',
);

export { SpinWheelRecord };

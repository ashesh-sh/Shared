import { Document, Model, model, Schema, Types } from 'mongoose';
import { IJackpotMachineRecord } from '../index';

interface JackpotMachineModel extends Model<JackpotMachineDoc> {
  build(attrs: IJackpotMachineRecord): JackpotMachineDoc;
}

// An interface that describes the properties
// that an Otp Document has
export interface JackpotMachineDoc extends Document {
  _id: Types.ObjectId;
  playerId: Types.ObjectId;
  gameId: Types.ObjectId;
  betAmount: number;
  wonAmount: number;
  hasTaken: boolean;
  bet: { [key: string]: number };
}

const jackpotMachineSchema = new Schema<JackpotMachineDoc, JackpotMachineModel>(
  {
    playerId: {
      type: Schema.Types.ObjectId,
      required: true,
    },
    gameId: {
      type: Schema.Types.ObjectId,
      required: true,
    },
    betAmount: {
      type: Number,
    },
    wonAmount: {
      type: Number,
    },
    hasTaken: {
      type: Boolean,
      default: false,
    },
    bet: {
      type: Schema.Types.Mixed,
    },
  },
  {
    timestamps: true,
  },
);
jackpotMachineSchema.statics.build = (attrs: IJackpotMachineRecord) => new JackpotMachineRecord(attrs);
const JackpotMachineRecord = model<JackpotMachineDoc, JackpotMachineModel>(
  'JackpotMachineRecord',
  jackpotMachineSchema,
  'jackpotMachineRecords',
);

export { JackpotMachineRecord };

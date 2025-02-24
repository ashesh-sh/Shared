import { Document, Model, model, Schema, Types } from 'mongoose';
import { ISlotFreeBonus } from '../types';

export interface SlotFreeBonusDoc extends Document {
  _id: Types.ObjectId;
  gameId: Types.ObjectId;
  playerId: Types.ObjectId;
  totalSpin?: number;
  remainingSpin?: number;
  startBalance?: number;
  wonAmount?: number;
  priceUsed?: number;
  maxWinAmount?: number;
  noOfWinRound?: number;
  multiplier?: number;
  freeRoundWin?: { [key: string]: number } | object;
  createdAt: Date;
  updatedAt: Date;
}

interface SlotFreeBonusModel extends Model<SlotFreeBonusDoc> {
  build(attrs: ISlotFreeBonus): SlotFreeBonusDoc;
}

const SlotFreeBonusSchema = new Schema<SlotFreeBonusDoc, SlotFreeBonusModel>(
  {
    playerId: {
      type: Schema.Types.ObjectId,
      required: true,
    },
    gameId: {
      type: Schema.Types.ObjectId,
      required: true,
    },
    totalSpin: {
      type: Number,
    },
    remainingSpin: {
      type: Number,
    },
    startBalance: {
      type: Number,
    },
    wonAmount: {
      type: Number,
    },
    priceUsed: {
      type: Number,
    },
    maxWinAmount: {
      type: Number,
    },
    noOfWinRound: {
      type: Number,
    },
    multiplier: {
      type: Number,
    },
    freeRoundWin: {
      type: Schema.Types.Mixed,
    },
  },
  {
    timestamps: true,
  },
);

SlotFreeBonusSchema.statics.build = (attrs: ISlotFreeBonus) => {
  return new SlotFreeBonus(attrs);
};

const SlotFreeBonus = model<SlotFreeBonusDoc, SlotFreeBonusModel>(
  'SlotFreeBonus',
  SlotFreeBonusSchema,
  'slotFreeBonuses',
);

export { SlotFreeBonus };

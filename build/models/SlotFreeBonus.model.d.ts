import { Document, Model, Types } from 'mongoose';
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
    freeRoundWin?: {
        [key: string]: number;
    } | object;
    createdAt: Date;
    updatedAt: Date;
}
interface SlotFreeBonusModel extends Model<SlotFreeBonusDoc> {
    build(attrs: ISlotFreeBonus): SlotFreeBonusDoc;
}
declare const SlotFreeBonus: SlotFreeBonusModel;
export { SlotFreeBonus };

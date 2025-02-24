import { Document, Model, Types } from 'mongoose';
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
declare const SpinWheelRecord: SpinWheelRecordModel;
export { SpinWheelRecord };

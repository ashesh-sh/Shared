import { Document, Model, Types } from 'mongoose';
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
declare const SpinTime: SpinTimeModel;
export { SpinTime };

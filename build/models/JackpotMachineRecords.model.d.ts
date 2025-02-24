import { Document, Model, Types } from 'mongoose';
import { IJackpotMachineRecord } from '../index';
interface JackpotMachineModel extends Model<JackpotMachineDoc> {
    build(attrs: IJackpotMachineRecord): JackpotMachineDoc;
}
export interface JackpotMachineDoc extends Document {
    _id: Types.ObjectId;
    playerId: Types.ObjectId;
    gameId: Types.ObjectId;
    betAmount: number;
    wonAmount: number;
    hasTaken: boolean;
    bet: {
        [key: string]: number;
    };
}
declare const JackpotMachineRecord: JackpotMachineModel;
export { JackpotMachineRecord };

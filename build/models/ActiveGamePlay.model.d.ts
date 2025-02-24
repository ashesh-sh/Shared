import { Document, Model, Types } from 'mongoose';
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
declare const ActiveGamePlay: ActiveGamePlayModel;
export { ActiveGamePlay };

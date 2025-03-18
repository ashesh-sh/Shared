import { Document, Model, Types } from 'mongoose';
import { IPlayerXp } from '../index';
import { PlayerXpSources, PlayerXpStatus } from '../types';
interface PlayerXpModel extends Model<PlayerXpDoc> {
    build(attrs: IPlayerXp): PlayerXpDoc;
}
export interface PlayerXpDoc extends Document {
    _id: Types.ObjectId;
    playerId: Types.ObjectId;
    xpBefore: Types.Decimal128;
    transactionXp: Types.Decimal128;
    xpAfter: Types.Decimal128;
    source: PlayerXpSources;
    isUsed: Boolean;
    status: PlayerXpStatus;
    remark?: string;
}
declare const PlayerXp: PlayerXpModel;
export { PlayerXp };

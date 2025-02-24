import { Document, Model, Types } from 'mongoose';
import { IPlayerLoginLog } from '../index';
interface PlayerLoginLogModel extends Model<PlayerLoginLogDoc> {
    build(attrs: IPlayerLoginLog): PlayerLoginLogDoc;
}
export interface PlayerLoginLogDoc extends Document {
    _id: Types.ObjectId;
    playerId: Types.ObjectId;
    ipAddress?: string;
    deviceType?: string;
    deviceModel?: string;
    deviceOs?: string;
    deviceOsVersion?: string;
    browser?: string;
    browserVersion?: string;
    createdAt: Date;
    updatedAt: Date;
}
declare const PlayerLoginLog: PlayerLoginLogModel;
export { PlayerLoginLog };

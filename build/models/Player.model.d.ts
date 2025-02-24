import { Document, Model, Types } from 'mongoose';
import { IPlayer } from '../types';
import { AdminDoc } from './Admin.model';
import { SettingDoc } from './Setting.model';
import { PlayerRegSource } from '../types';
export interface PlayerDoc extends Document {
    _id: Types.ObjectId;
    name?: string;
    username: string;
    password: string;
    phoneNumber?: string;
    email?: string;
    countryCode?: string;
    status?: boolean;
    isDeleted?: boolean;
    balance?: number;
    cryptoBalance?: Types.Decimal128;
    regSource: PlayerRegSource;
    won?: number;
    spent?: number;
    totalWon?: number;
    totalSpent?: number;
    bonusAmount?: number;
    grandJPWon?: number;
    grandJPWonCount?: number;
    miniJPWon?: number;
    miniJPWonCount?: number;
    generalWon?: number;
    generalWonCount?: number;
    isOnline?: boolean;
    isPlaying?: boolean;
    settingId: Types.ObjectId;
    isGuest?: boolean;
    deviceIds?: string[];
    lastLogin?: Date;
    socketId?: string;
    createdBy?: Types.ObjectId;
    updatedBy?: Types.ObjectId;
    createdAt?: Date;
    updatedAt?: Date;
    store?: Partial<AdminDoc>;
    settings?: Partial<SettingDoc>;
}
interface PlayerModel extends Model<PlayerDoc> {
    build(attrs: IPlayer): PlayerDoc;
}
declare const Player: PlayerModel;
export { Player };

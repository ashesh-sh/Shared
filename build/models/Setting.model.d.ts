import { Document, Model, Types } from 'mongoose';
import { ISetting } from '../types';
export interface SettingDoc extends Document {
    _id: Types.ObjectId;
    adminId: Types.ObjectId;
    grandJP: boolean;
    grandJPLimit: number;
    majorJP: boolean;
    majorJPLimit: number;
    minorJP: boolean;
    minorJPLimit: number;
    miniJP: boolean;
    miniJPLimit: number;
    grandScore: number;
    majorScore: number;
    minorScore: number;
    miniScore: number;
    miniShareNum: number;
    maxShareNum: number;
    minHolding: number;
    maxHolding: number;
    holding: number;
    dollarStatus: boolean;
    createdBy?: Types.ObjectId;
    updatedBy?: Types.ObjectId;
    createdAt: Date;
    updatedAt: Date;
}
interface SettingModel extends Model<SettingDoc> {
    build(attrs: ISetting): SettingDoc;
}
declare const Setting: SettingModel;
export { Setting };

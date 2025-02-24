import { Types } from 'mongoose';
export interface ISetting {
    _id?: Types.ObjectId;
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
    createdAt?: Date;
    updatedAt?: Date;
}

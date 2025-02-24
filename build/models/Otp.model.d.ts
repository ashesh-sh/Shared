import { Document, Model, Types } from 'mongoose';
import { IOtp } from '../index';
interface OTPModel extends Model<OtpDoc> {
    build(attrs: IOtp): OtpDoc;
}
export interface OtpDoc extends Document {
    _id: Types.ObjectId;
    pin: string;
    isUsed?: boolean;
    expiration: number;
    email: string;
    phoneNumber: string;
    createdAt: string;
    updatedAt: string;
    countryCode: string;
}
declare const Otp: OTPModel;
export { Otp };

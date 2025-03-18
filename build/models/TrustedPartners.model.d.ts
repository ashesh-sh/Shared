import { Document, Model, Types } from 'mongoose';
import { ITrustedPartner } from '../types';
export interface TrustedPartnerDoc extends Document {
    _id: Types.ObjectId;
    name: string;
    socialLinks: {
        platform: string;
        url: string;
    }[];
    contactNumber: string;
    address: string;
    imageLink?: string;
    isActive?: boolean;
    isDeleted?: boolean;
    createdBy?: Types.ObjectId;
    updatedBy?: Types.ObjectId;
    createdAt: Date;
    updatedAt: Date;
}
interface TrustedPartnerModel extends Model<TrustedPartnerDoc> {
    build(attrs: ITrustedPartner): TrustedPartnerDoc;
}
declare const TrustedPartner: TrustedPartnerModel;
export { TrustedPartner };

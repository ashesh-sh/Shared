import { Document, Model, model, Schema, Types } from 'mongoose';
import { AccountType, ITrustedPartner } from '../types';

export interface TrustedPartnerDoc extends Document {
  _id: Types.ObjectId;
  name: string;
  role: AccountType;
  socialLinks: { [key: string]: string }[];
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

const TrustedPartnerSchema = new Schema<TrustedPartnerDoc, TrustedPartnerModel>(
  {
    name: { type: String, required: true },
    role: { type: String, required: true, enum: AccountType },
    socialLinks: {
      type: [
        {
          type: Map,
          of: String,
        },
      ],
      required: false,
      default: [],
    },
    contactNumber: { type: String, required: false },
    address: { type: String, required: false },
    imageLink: { type: String, required: false },
    isActive: { type: Boolean, default: true },
    isDeleted: { type: Boolean, default: false },
    createdBy: {
      type: Schema.Types.ObjectId,
    },
    updatedBy: {
      type: Schema.Types.ObjectId,
    },
  },
  {
    timestamps: true,
  },
);

TrustedPartnerSchema.statics.build = (attrs: ITrustedPartner) => {
  return new TrustedPartner(attrs);
};

const TrustedPartner = model<TrustedPartnerDoc, TrustedPartnerModel>(
  'TrustedPartner',
  TrustedPartnerSchema,
  'trustedPartners',
);

export { TrustedPartner };

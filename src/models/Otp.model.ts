import { Document, Model, model, Schema, Types } from 'mongoose';
import { IOtp } from '../index';

interface OTPModel extends Model<OtpDoc> {
  build(attrs: IOtp): OtpDoc;
}

// An interface that describes the properties
// that an Otp Document has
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

const otpSchema = new Schema<OtpDoc, OTPModel>(
  {
    pin: {
      type: String,
      required: true,
    },
    email: {
      type: String,
    },
    phoneNumber: {
      type: String,
    },
    countryCode: {
      type: String,
    },
    isUsed: {
      type: Boolean,
      default: false,
      required: false,
    },
    expiration: {
      type: Number,
      required: true,
    },
  },
  {
    timestamps: true,
  },
);
otpSchema.statics.build = (attrs: IOtp) => new Otp(attrs);
const Otp = model<OtpDoc, OTPModel>('Otp', otpSchema, 'otp');

export { Otp };

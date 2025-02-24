import { Document, Model, model, Schema, Types } from 'mongoose';
import { AccountType, IAdmin } from '../types';
import { SettingDoc } from './Setting.model';

export interface AdminDoc extends Document {
  _id: Types.ObjectId;
  email?: string;
  username: string;
  password: string;
  accountType: AccountType;
  balance: number;
  status?: boolean;
  isDeleted?: boolean;
  totalWon?: number;
  totalLost?: number;
  totalRecharged?: number;
  totalRedeemed?: number;
  holdBalance?: number;
  cryptoBalance?: Types.Decimal128;
  totalCryptoRecharged?: Types.Decimal128;
  totalCryptoRedeemed?: Types.Decimal128;
  isOnline?: boolean;
  settingId: Types.ObjectId;
  lastLogin: Date;
  createdBy?: Types.ObjectId;
  updatedBy?: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
  children?: AdminDoc[];
  manager?: Partial<AdminDoc>;
  settings?: SettingDoc;
}

interface AdminModel extends Model<AdminDoc> {
  build(attrs: IAdmin): AdminDoc;
}

const AdminSchema = new Schema<AdminDoc, AdminModel>(
  {
    email: {
      type: String,
      required: false,
    },
    username: {
      type: String,
      required: true,
    },
    password: {
      type: String,
      required: true,
    },
    accountType: {
      type: String,
      required: true,
    },
    balance: {
      type: Number,
      default: 0,
    },
    holdBalance: {
      type: Number,
      default: 0,
    },
    totalWon: {
      type: Number,
    },
    totalLost: {
      type: Number,
    },
    isOnline: {
      type: Boolean,
      default: false,
    },
    settingId: {
      type: Schema.Types.ObjectId,
      required: true,
    },
    lastLogin: {
      type: Date,
    },
    totalRecharged: {
      type: Number,
    },
    totalRedeemed: {
      type: Number,
    },
    cryptoBalance: {
      type: Types.Decimal128,
    },
    totalCryptoRecharged: {
      type: Types.Decimal128,
    },
    totalCryptoRedeemed: {
      type: Types.Decimal128,
    },
    status: {
      type: Boolean,
      default: true,
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
    createdBy: {
      type: Schema.Types.ObjectId,
    },
    updatedBy: {
      type: Schema.Types.ObjectId,
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform(_doc: any, ret: any) {
        delete ret.password;
      },
    },
  },
);

AdminSchema.statics.build = (attrs: IAdmin) => {
  return new Admin(attrs);
};

const Admin = model<AdminDoc, AdminModel>('Admin', AdminSchema, 'admins');

export { Admin };

import { Document, Model, model, Schema, Types } from 'mongoose';
import { IWallet, WalletUserType } from '../types';

export interface WalletDoc extends Document {
  _id: Types.ObjectId;
  userId: Types.ObjectId;
  privateKey: string;
  publicKey: string;
  addressHex: string;
  addressBase58: string;
  userType: WalletUserType;
  balance: number;
  createdAt: Date;
  updatedAt: Date;
}

interface WalletModel extends Model<WalletDoc> {
  build(attrs: IWallet): WalletDoc;
}

const WalletSchema = new Schema<WalletDoc, WalletModel>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      required: true,
    },
    privateKey: {
      type: String,
      required: true,
    },
    publicKey: {
      type: String,
      required: true,
    },
    addressHex: {
      type: String,
      required: true,
    },
    addressBase58: {
      type: String,
      required: true,
    },
    userType: {
      type: String,
      required: true,
      enum: WalletUserType,
    },
    balance: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  },
);

WalletSchema.statics.build = (attrs: IWallet) => {
  return new Wallet(attrs);
};

const Wallet = model<WalletDoc, WalletModel>('Wallet', WalletSchema, 'wallet');

export { Wallet };

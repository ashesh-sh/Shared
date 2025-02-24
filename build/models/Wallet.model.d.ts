import { Document, Model, Types } from 'mongoose';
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
declare const Wallet: WalletModel;
export { Wallet };

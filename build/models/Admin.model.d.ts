import { Document, Model, Types } from 'mongoose';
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
declare const Admin: AdminModel;
export { Admin };

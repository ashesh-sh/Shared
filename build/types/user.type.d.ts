import { Types } from 'mongoose';
import { AccountType } from './admin.type';
export interface UserPayload {
    _id: Types.ObjectId;
    email?: string;
    username: string;
    password: string;
    code?: number;
    subscription?: boolean;
    accountType: AccountType;
    settingId?: Types.ObjectId;
}

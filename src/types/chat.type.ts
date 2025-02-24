import { Types } from 'mongoose';
import { AccountType } from './admin.type';
import { MessageType } from '../models/ChatMessages.model';

export interface IChatMessage {
    message?: string;
    senderId: Types.ObjectId;
    receiverId: Types.ObjectId;
    senderAccountType: AccountType;
    receiverAccountType: AccountType;
    messageType?: MessageType;
    image?: string;
    createdAt?: Date;
    updatedAt?: Date;
}

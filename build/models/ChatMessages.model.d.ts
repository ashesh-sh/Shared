import { Document, Model, Types } from 'mongoose';
import { AccountType, IChatMessage } from '../types';
export declare enum MessageType {
    Message = "Message",
    Transaction = "Transaction"
}
export interface ChatMessageDoc extends Document {
    _id: Types.ObjectId;
    message?: string;
    senderId: Types.ObjectId;
    receiverId?: Types.ObjectId;
    senderAccountType: AccountType;
    receiverAccountType: AccountType;
    messageType?: MessageType;
    isDeleted: boolean;
    image?: string;
    createdAt: Date;
    updatedAt: Date;
}
interface ChatMessageModel extends Model<ChatMessageDoc> {
    build(attrs: IChatMessage): ChatMessageDoc;
}
declare const ChatMessage: ChatMessageModel;
export { ChatMessage };

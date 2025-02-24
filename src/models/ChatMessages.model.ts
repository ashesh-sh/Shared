import { Document, Model, model, Schema, Types } from 'mongoose';
import { AccountType, IChatMessage } from '../types';

export enum MessageType {
  Message = 'Message',
  Transaction = 'Transaction',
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

const ChatMessageSchema = new Schema<ChatMessageDoc, ChatMessageModel>(
  {
    message: {
      type: String,
    },
    image: {
      type: String,
    },
    senderId: {
      type: Schema.Types.ObjectId,
      required: true,
    },
    receiverId: {
      type: Schema.Types.ObjectId,
      required: true,
    },
    receiverAccountType: {
      type: String,
      required: true,
      enum: AccountType,
    },
    senderAccountType: {
      type: String,
      required: true,
      enum: AccountType,
    },
    messageType: {
      type: String,
      enum: MessageType,
      default: MessageType.Message,
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  },
);

ChatMessageSchema.statics.build = (attrs: IChatMessage) => {
  return new ChatMessage(attrs);
};

const ChatMessage = model<ChatMessageDoc, ChatMessageModel>('ChatMessage', ChatMessageSchema, 'chatMessages');

export { ChatMessage };

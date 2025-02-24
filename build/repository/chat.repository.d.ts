import { Types } from 'mongoose';
import { IChatMessage, PaginationType } from '../types';
export declare const addChatMessage: (data: IChatMessage) => Promise<import("../models").ChatMessageDoc>;
export declare const getChatMessages: (senderId: Types.ObjectId, receiverId: Types.ObjectId, pagination: PaginationType) => Promise<{
    rows: any;
    count: any;
}>;
export declare const getChatConversations: (userId: Types.ObjectId) => Promise<any[]>;

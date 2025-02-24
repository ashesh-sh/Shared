import { Types } from 'mongoose';
import { ChatMessage } from '../models';
import { IChatMessage, PaginationType } from '../types';
import { queryAggregator } from '../utility/queryAggregator';

export const addChatMessage = async (data: IChatMessage) => {
  try {
    const chatMessage = ChatMessage.build(data);
    return await chatMessage.save();
  } catch (error) {
    throw error;
  }
};

export const getChatMessages = async (
  senderId: Types.ObjectId,
  receiverId: Types.ObjectId,
  pagination: PaginationType,
) => {
  try {
    const baseQuery = ChatMessage.aggregate([
      {
        $match: {
          $or: [
            { $and: [{ senderId }, { receiverId }] },
            { $and: [{ senderId: receiverId }, { receiverId: senderId }] },
          ],
        },
      },
      {
        $sort: {
          createdAt: -1,
        },
      },
      {
        $project: {
          _id: 0,
          message: 1,
          time: '$createdAt',
          messageType: '$messageType',
          type: {
            $cond: {
              if: { $eq: ['$senderId', senderId] },
              then: 'sent',
              else: 'received',
            },
          },
          imageURL: '$image',
        },
      },
    ]);
    return await queryAggregator(ChatMessage, baseQuery, pagination);
  } catch (error) {
    throw error;
  }
};

export const getChatConversations = async (userId: Types.ObjectId) => {
  try {
    return await ChatMessage.aggregate([
      {
        $match: {
          $or: [{ senderId: userId }, { receiverId: userId }],
        },
      },
      {
        $project: {
          otherParty: {
            $cond: {
              if: { $eq: ['$senderId', userId] },
              then: '$receiverId',
              else: '$senderId',
            },
          },
          otherPartyAccountType: {
            $cond: {
              if: { $eq: ['$senderId', userId] },
              then: '$receiverAccountType',
              else: '$senderAccountType',
            },
          },
          message: 1,
          createdAt: 1,
        },
      },
      {
        $sort: { createdAt: -1 },
      },
      {
        $group: {
          _id: '$otherParty',
          latestMessage: { $first: '$message' },
          accountType: { $first: '$otherPartyAccountType' },
          createdAt: { $first: '$createdAt' },
          count: { $sum: 1 },
        },
      },
      {
        $lookup: {
          from: 'players',
          localField: '_id',
          foreignField: '_id',
          as: 'player',
        },
      },
      {
        $lookup: {
          from: 'admins',
          localField: '_id',
          foreignField: '_id',
          as: 'admin',
        },
      },
      {
        $addFields: {
          mergedData: {
            $cond: {
              if: { $eq: ['$accountType', 'PLAYER'] },
              then: '$player',
              else: '$admin',
            },
          },
        },
      },
      {
        $unwind: {
          path: '$mergedData',
          preserveNullAndEmptyArrays: true,
        },
      },
      {
        $sort: { createdAt: -1 },
      },
      {
        $project: {
          _id: 0,
          id: '$_id',
          latestMessage: 1,
          accountType: 1,
          latestMessageTime: '$createdAt',
          username: '$mergedData.username',
        },
      },
    ]);
  } catch (error) {
    throw error;
  }
};

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ChatMessage = exports.MessageType = void 0;
var mongoose_1 = require("mongoose");
var types_1 = require("../types");
var MessageType;
(function (MessageType) {
    MessageType["Message"] = "Message";
    MessageType["Transaction"] = "Transaction";
})(MessageType || (exports.MessageType = MessageType = {}));
var ChatMessageSchema = new mongoose_1.Schema({
    message: {
        type: String,
    },
    image: {
        type: String,
    },
    senderId: {
        type: mongoose_1.Schema.Types.ObjectId,
        required: true,
    },
    receiverId: {
        type: mongoose_1.Schema.Types.ObjectId,
        required: true,
    },
    receiverAccountType: {
        type: String,
        required: true,
        enum: types_1.AccountType,
    },
    senderAccountType: {
        type: String,
        required: true,
        enum: types_1.AccountType,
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
}, {
    timestamps: true,
});
ChatMessageSchema.statics.build = function (attrs) {
    return new ChatMessage(attrs);
};
var ChatMessage = (0, mongoose_1.model)('ChatMessage', ChatMessageSchema, 'chatMessages');
exports.ChatMessage = ChatMessage;

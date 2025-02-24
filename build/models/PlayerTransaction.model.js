"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PlayerTransaction = void 0;
var mongoose_1 = require("mongoose");
var types_1 = require("../types");
var PlayerTransactionSchema = new mongoose_1.Schema({
    playerId: {
        type: mongoose_1.Schema.Types.ObjectId,
        required: true,
    },
    adminId: {
        type: mongoose_1.Schema.Types.ObjectId,
        required: true,
    },
    transactionType: {
        type: String,
        enum: types_1.TransactionType,
        required: true,
    },
    balanceBefore: {
        type: Number,
        required: true,
    },
    transactionAmount: {
        type: Number,
        required: true,
    },
    balanceAfter: {
        type: Number,
        required: true,
    },
    ipAddress: {
        type: String,
    },
    income: {
        type: Number,
    },
    remark: {
        type: String,
    },
}, {
    timestamps: true,
});
PlayerTransactionSchema.statics.build = function (attrs) {
    return new PlayerTransaction(attrs);
};
var PlayerTransaction = (0, mongoose_1.model)('PlayerTransaction', PlayerTransactionSchema, 'playerTransactions');
exports.PlayerTransaction = PlayerTransaction;

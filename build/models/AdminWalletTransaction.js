"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminWalletTransaction = void 0;
var mongoose_1 = require("mongoose");
var types_1 = require("../types");
var WalletTransactionSchema = new mongoose_1.Schema({
    from: {
        type: String,
    },
    to: {
        type: String,
    },
    senderId: {
        type: mongoose_1.Schema.Types.ObjectId,
        required: true,
        ref: 'Admin',
    },
    receiverId: {
        type: mongoose_1.Schema.Types.ObjectId,
        required: true,
        ref: 'Admin',
    },
    transactionType: {
        type: String,
        required: true,
        enum: ['Deposit', 'Withdrawal'],
    },
    initialAmount: {
        type: Number,
        required: true,
    },
    totalOutComeAmount: {
        type: Number,
        required: true,
        default: 0,
    },
    status: {
        type: String,
        required: true,
        enum: types_1.WalletTransactionStatus,
        default: types_1.WalletTransactionStatus.PENDING,
    },
    transactionHash: {
        type: String,
    },
}, {
    timestamps: true,
});
WalletTransactionSchema.statics.build = function (attrs) {
    return new AdminWalletTransaction(attrs);
};
var AdminWalletTransaction = (0, mongoose_1.model)('AdminWalletTransaction', WalletTransactionSchema, 'adminWalletTransactions');
exports.AdminWalletTransaction = AdminWalletTransaction;

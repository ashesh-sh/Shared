"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PlayerWalletTransaction = void 0;
var mongoose_1 = require("mongoose");
var types_1 = require("../types");
var PlayerWalletTransactionSchema = new mongoose_1.Schema({
    from: {
        type: String,
    },
    to: {
        type: String,
    },
    playerId: {
        type: mongoose_1.Schema.Types.ObjectId,
        required: true,
        ref: 'Player',
    },
    adminId: {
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
        default: '',
    },
}, {
    timestamps: true,
});
PlayerWalletTransactionSchema.statics.build = function (attrs) {
    return new PlayerWalletTransaction(attrs);
};
var PlayerWalletTransaction = (0, mongoose_1.model)('PlayerWalletTransaction', PlayerWalletTransactionSchema, 'playerWalletTransactions');
exports.PlayerWalletTransaction = PlayerWalletTransaction;

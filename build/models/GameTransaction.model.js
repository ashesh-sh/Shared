"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GameTransaction = void 0;
var mongoose_1 = require("mongoose");
var GameTransactionSchema = new mongoose_1.Schema({
    playerId: {
        type: mongoose_1.Schema.Types.ObjectId,
        required: true,
    },
    gameId: {
        type: mongoose_1.Schema.Types.ObjectId,
        required: true,
    },
    adminId: {
        type: mongoose_1.Schema.Types.ObjectId,
    },
    spent: {
        type: Number,
    },
    won: {
        type: Number,
    },
    balanceBefore: {
        type: Number,
    },
    balanceAfter: {
        type: Number,
    },
    payload: { type: mongoose_1.Schema.Types.Mixed },
}, {
    timestamps: true,
});
GameTransactionSchema.statics.build = function (attrs) {
    return new GameTransaction(attrs);
};
GameTransactionSchema.index({ gameId: 1 });
GameTransactionSchema.index({ createdAt: 1 });
GameTransactionSchema.index({ playerId: 1 });
GameTransactionSchema.index({ adminId: 1 });
var GameTransaction = (0, mongoose_1.model)('GameTransaction', GameTransactionSchema, 'gameTransactions');
exports.GameTransaction = GameTransaction;

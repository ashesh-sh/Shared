"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminTransaction = void 0;
var mongoose_1 = require("mongoose");
var types_1 = require("../types");
var AdminTransactionSchema = new mongoose_1.Schema({
    accountId: {
        type: mongoose_1.Schema.Types.ObjectId,
        required: true,
    },
    cashierId: {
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
    balanceAfter: {
        type: Number,
        required: true,
    },
    transactionAmount: {
        type: Number,
        required: true,
    },
    remark: {
        type: String,
    },
}, {
    timestamps: true,
});
AdminTransactionSchema.statics.build = function (attrs) {
    return new AdminTransaction(attrs);
};
var AdminTransaction = (0, mongoose_1.model)('AdminTransaction', AdminTransactionSchema, 'adminTransactions');
exports.AdminTransaction = AdminTransaction;

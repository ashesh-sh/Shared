"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CryptoTransaction = void 0;
var mongoose_1 = require("mongoose");
var types_1 = require("../types");
var cryptoTransactionSchema = new mongoose_1.Schema({
    playerId: {
        type: mongoose_1.Schema.Types.ObjectId,
    },
    adminId: {
        type: mongoose_1.Schema.Types.ObjectId,
    },
    transactionType: {
        type: String,
        enum: types_1.TransactionType,
        required: true,
    },
    transactionStatus: {
        type: String,
        enum: types_1.TransactionStatus,
        required: true,
    },
    target: {
        type: String,
        enum: types_1.CryptoTarget,
        required: true,
    },
    balanceBefore: {
        type: mongoose_1.Types.Decimal128,
    },
    transactionAmount: {
        type: mongoose_1.Types.Decimal128,
        required: true,
    },
    balanceAfter: {
        type: mongoose_1.Types.Decimal128,
    },
    totalOutComeAmount: {
        type: mongoose_1.Schema.Types.Decimal128,
        required: false,
    },
    payableAmount: {
        type: mongoose_1.Schema.Types.Decimal128,
        required: false,
    },
    payableToken: {
        type: String,
        required: false,
    },
    qrUrl: {
        type: String,
    },
    remark: {
        type: String,
    },
}, {
    timestamps: true,
    toJSON: {
        virtuals: true,
        transform: function (_doc, ret) {
            ret.transactionAmount = ret.transactionAmount.toString();
        },
    },
});
cryptoTransactionSchema.statics.build = function (attrs) {
    return new CryptoTransaction(attrs);
};
var CryptoTransaction = (0, mongoose_1.model)('CryptoTransaction', cryptoTransactionSchema, 'cryptoTransactions');
exports.CryptoTransaction = CryptoTransaction;

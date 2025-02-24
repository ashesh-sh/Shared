"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Wallet = void 0;
var mongoose_1 = require("mongoose");
var types_1 = require("../types");
var WalletSchema = new mongoose_1.Schema({
    userId: {
        type: mongoose_1.Schema.Types.ObjectId,
        required: true,
    },
    privateKey: {
        type: String,
        required: true,
    },
    publicKey: {
        type: String,
        required: true,
    },
    addressHex: {
        type: String,
        required: true,
    },
    addressBase58: {
        type: String,
        required: true,
    },
    userType: {
        type: String,
        required: true,
        enum: types_1.WalletUserType,
    },
    balance: {
        type: Number,
        default: 0,
    },
}, {
    timestamps: true,
});
WalletSchema.statics.build = function (attrs) {
    return new Wallet(attrs);
};
var Wallet = (0, mongoose_1.model)('Wallet', WalletSchema, 'wallet');
exports.Wallet = Wallet;

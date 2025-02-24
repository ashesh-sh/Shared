"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Admin = void 0;
var mongoose_1 = require("mongoose");
var AdminSchema = new mongoose_1.Schema({
    email: {
        type: String,
        required: false,
    },
    username: {
        type: String,
        required: true,
    },
    password: {
        type: String,
        required: true,
    },
    accountType: {
        type: String,
        required: true,
    },
    balance: {
        type: Number,
        default: 0,
    },
    holdBalance: {
        type: Number,
        default: 0,
    },
    totalWon: {
        type: Number,
    },
    totalLost: {
        type: Number,
    },
    isOnline: {
        type: Boolean,
        default: false,
    },
    settingId: {
        type: mongoose_1.Schema.Types.ObjectId,
        required: true,
    },
    lastLogin: {
        type: Date,
    },
    totalRecharged: {
        type: Number,
    },
    totalRedeemed: {
        type: Number,
    },
    cryptoBalance: {
        type: mongoose_1.Types.Decimal128,
    },
    totalCryptoRecharged: {
        type: mongoose_1.Types.Decimal128,
    },
    totalCryptoRedeemed: {
        type: mongoose_1.Types.Decimal128,
    },
    status: {
        type: Boolean,
        default: true,
    },
    isDeleted: {
        type: Boolean,
        default: false,
    },
    createdBy: {
        type: mongoose_1.Schema.Types.ObjectId,
    },
    updatedBy: {
        type: mongoose_1.Schema.Types.ObjectId,
    },
}, {
    timestamps: true,
    toJSON: {
        transform: function (_doc, ret) {
            delete ret.password;
        },
    },
});
AdminSchema.statics.build = function (attrs) {
    return new Admin(attrs);
};
var Admin = (0, mongoose_1.model)('Admin', AdminSchema, 'admins');
exports.Admin = Admin;

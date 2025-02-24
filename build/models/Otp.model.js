"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Otp = void 0;
var mongoose_1 = require("mongoose");
var otpSchema = new mongoose_1.Schema({
    pin: {
        type: String,
        required: true,
    },
    email: {
        type: String,
    },
    phoneNumber: {
        type: String,
    },
    countryCode: {
        type: String,
    },
    isUsed: {
        type: Boolean,
        default: false,
        required: false,
    },
    expiration: {
        type: Number,
        required: true,
    },
}, {
    timestamps: true,
});
otpSchema.statics.build = function (attrs) { return new Otp(attrs); };
var Otp = (0, mongoose_1.model)('Otp', otpSchema, 'otp');
exports.Otp = Otp;

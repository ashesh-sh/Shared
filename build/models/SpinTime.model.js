"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SpinTime = void 0;
var mongoose_1 = require("mongoose");
var types_1 = require("../types");
var SpinTimeSchema = new mongoose_1.Schema({
    playerId: {
        type: mongoose_1.Schema.Types.ObjectId,
        required: true,
    },
    spinType: {
        type: String,
        enum: types_1.SpinType,
        required: true,
    },
    status: {
        type: Boolean,
        default: true,
    },
    renewOn: {
        type: Date,
    },
    lastSpunAt: {
        type: Date,
    },
}, {
    timestamps: true,
});
SpinTimeSchema.statics.build = function (attrs) {
    return new SpinTime(attrs);
};
var SpinTime = (0, mongoose_1.model)('SpinTime', SpinTimeSchema, 'spinTimes');
exports.SpinTime = SpinTime;

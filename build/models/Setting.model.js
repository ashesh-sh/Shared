"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Setting = void 0;
var mongoose_1 = require("mongoose");
var SettingSchema = new mongoose_1.Schema({
    adminId: {
        type: mongoose_1.Schema.Types.ObjectId,
        required: false,
    },
    grandJP: {
        type: Boolean,
    },
    grandJPLimit: {
        type: Number,
        default: 1500,
    },
    majorJP: {
        type: Boolean,
    },
    majorJPLimit: {
        type: Number,
        default: 500,
    },
    minorJP: {
        type: Boolean,
    },
    minorJPLimit: {
        type: Number,
        default: 100,
    },
    miniJP: {
        type: Boolean,
    },
    miniJPLimit: {
        type: Number,
        default: 100,
    },
    grandScore: {
        type: Number,
        default: 1500,
    },
    majorScore: {
        type: Number,
        default: 1500,
    },
    minorScore: {
        type: Number,
        default: 100,
    },
    miniScore: {
        type: Number,
        default: 20,
    },
    miniShareNum: {
        type: Number,
        default: 2,
    },
    maxShareNum: {
        type: Number,
        default: 8,
    },
    minHolding: {
        type: Number,
        default: 0,
    },
    maxHolding: {
        type: Number,
        default: 100,
    },
    holding: {
        type: Number,
        default: 30,
    },
    createdBy: {
        type: mongoose_1.Schema.Types.ObjectId,
    },
    updatedBy: {
        type: mongoose_1.Schema.Types.ObjectId,
    },
    dollarStatus: {
        type: Boolean,
    },
}, {
    timestamps: true,
});
SettingSchema.statics.build = function (attrs) {
    return new Setting(attrs);
};
var Setting = (0, mongoose_1.model)('Setting', SettingSchema, 'settings');
exports.Setting = Setting;

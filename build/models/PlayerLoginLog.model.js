"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PlayerLoginLog = void 0;
var mongoose_1 = require("mongoose");
var playerLoginLogSchema = new mongoose_1.Schema({
    playerId: {
        type: mongoose_1.Schema.Types.ObjectId,
        required: true,
    },
    ipAddress: {
        type: String,
    },
    deviceType: {
        type: String,
    },
    deviceModel: {
        type: String,
    },
    deviceOs: {
        type: String,
    },
    deviceOsVersion: {
        type: String,
    },
    browser: {
        type: String,
    },
    browserVersion: {
        type: String,
    },
}, {
    timestamps: true,
});
playerLoginLogSchema.statics.build = function (attrs) { return new PlayerLoginLog(attrs); };
var PlayerLoginLog = (0, mongoose_1.model)('PlayerLoginLog', playerLoginLogSchema, 'playerLoginLogs');
exports.PlayerLoginLog = PlayerLoginLog;

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ServerLog = void 0;
var mongoose_1 = require("mongoose");
var serverLog_type_1 = require("../types/serverLog.type");
var ServerLogSchema = new mongoose_1.Schema({
    userContext: {
        type: mongoose_1.Schema.Types.Mixed,
        default: JSON.stringify({}),
    },
    parameters: {
        type: mongoose_1.Schema.Types.Mixed,
        default: {},
    },
    path: {
        type: String,
        required: true,
    },
    response: {
        type: mongoose_1.Schema.Types.Mixed,
        default: JSON.stringify({}),
    },
    logLevel: {
        type: String,
        enum: Object.values(serverLog_type_1.LogLevel),
    },
    createdBy: {
        type: mongoose_1.Schema.Types.ObjectId,
    },
}, {
    timestamps: true,
});
ServerLogSchema.statics.build = function (attrs) {
    return new ServerLog(attrs);
};
ServerLogSchema.statics.filterableAttributes = function () { return ['logLevel']; };
ServerLogSchema.statics.dateRangeAttributes = function () { return ['createdAt', 'updatedAt']; };
ServerLogSchema.statics.searchAbleAttributes = function () { return ['logLevel', 'parameters', 'response']; };
var ServerLog = (0, mongoose_1.model)('ServerLog', ServerLogSchema, 'serverLogs');
exports.ServerLog = ServerLog;

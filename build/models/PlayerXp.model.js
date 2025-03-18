"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PlayerXp = void 0;
var mongoose_1 = require("mongoose");
var types_1 = require("../types");
var playerXpSchema = new mongoose_1.Schema({
    playerId: {
        type: mongoose_1.Schema.Types.ObjectId,
        required: true,
    },
    xpBefore: {
        type: mongoose_1.Schema.Types.Decimal128,
        required: true,
    },
    transactionXp: {
        type: mongoose_1.Schema.Types.Decimal128,
        required: true,
    },
    xpAfter: {
        type: mongoose_1.Schema.Types.Decimal128,
        required: true,
    },
    source: {
        type: String,
        enum: types_1.PlayerXpSources,
        required: true,
    },
    isUsed: {
        type: Boolean,
        default: false,
    },
    status: {
        type: String,
        enum: types_1.PlayerXpStatus,
        default: types_1.PlayerXpStatus.active,
    },
    remark: {
        type: String,
    },
}, {
    timestamps: true,
});
playerXpSchema.statics.build = function (attrs) { return new PlayerXp(attrs); };
var PlayerXp = (0, mongoose_1.model)('PlayerXp', playerXpSchema, 'playerXp');
exports.PlayerXp = PlayerXp;

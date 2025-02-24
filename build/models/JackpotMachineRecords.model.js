"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.JackpotMachineRecord = void 0;
var mongoose_1 = require("mongoose");
var jackpotMachineSchema = new mongoose_1.Schema({
    playerId: {
        type: mongoose_1.Schema.Types.ObjectId,
        required: true,
    },
    gameId: {
        type: mongoose_1.Schema.Types.ObjectId,
        required: true,
    },
    betAmount: {
        type: Number,
    },
    wonAmount: {
        type: Number,
    },
    hasTaken: {
        type: Boolean,
        default: false,
    },
    bet: {
        type: mongoose_1.Schema.Types.Mixed,
    },
}, {
    timestamps: true,
});
jackpotMachineSchema.statics.build = function (attrs) { return new JackpotMachineRecord(attrs); };
var JackpotMachineRecord = (0, mongoose_1.model)('JackpotMachineRecord', jackpotMachineSchema, 'jackpotMachineRecords');
exports.JackpotMachineRecord = JackpotMachineRecord;

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SpinWheelRecord = void 0;
var mongoose_1 = require("mongoose");
var SpinWheelRecordSchema = new mongoose_1.Schema({
    playerId: {
        type: mongoose_1.Schema.Types.ObjectId,
        required: true,
    },
    gameId: {
        type: mongoose_1.Schema.Types.ObjectId,
        required: true,
    },
}, {
    timestamps: true,
});
SpinWheelRecordSchema.statics.build = function (attrs) {
    return new SpinWheelRecord(attrs);
};
var SpinWheelRecord = (0, mongoose_1.model)('SpinWheelRecord', SpinWheelRecordSchema, 'spinWheelRecords');
exports.SpinWheelRecord = SpinWheelRecord;

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SlotFreeBonus = void 0;
var mongoose_1 = require("mongoose");
var SlotFreeBonusSchema = new mongoose_1.Schema({
    playerId: {
        type: mongoose_1.Schema.Types.ObjectId,
        required: true,
    },
    gameId: {
        type: mongoose_1.Schema.Types.ObjectId,
        required: true,
    },
    totalSpin: {
        type: Number,
    },
    remainingSpin: {
        type: Number,
    },
    startBalance: {
        type: Number,
    },
    wonAmount: {
        type: Number,
    },
    priceUsed: {
        type: Number,
    },
    maxWinAmount: {
        type: Number,
    },
    noOfWinRound: {
        type: Number,
    },
    multiplier: {
        type: Number,
    },
    freeRoundWin: {
        type: mongoose_1.Schema.Types.Mixed,
    },
}, {
    timestamps: true,
});
SlotFreeBonusSchema.statics.build = function (attrs) {
    return new SlotFreeBonus(attrs);
};
var SlotFreeBonus = (0, mongoose_1.model)('SlotFreeBonus', SlotFreeBonusSchema, 'slotFreeBonuses');
exports.SlotFreeBonus = SlotFreeBonus;

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ActiveGamePlay = void 0;
var mongoose_1 = require("mongoose");
var ActiveGamePlaySchema = new mongoose_1.Schema({
    playerId: {
        type: mongoose_1.Schema.Types.ObjectId,
        required: true,
    },
    gameId: {
        type: mongoose_1.Schema.Types.ObjectId,
        required: true,
    },
    maxWin: {
        type: Number,
    },
}, {
    timestamps: true,
});
ActiveGamePlaySchema.statics.build = function (attrs) {
    return new ActiveGamePlay(attrs);
};
var ActiveGamePlay = (0, mongoose_1.model)('ActiveGamePlay', ActiveGamePlaySchema, 'activeGamePlay');
exports.ActiveGamePlay = ActiveGamePlay;

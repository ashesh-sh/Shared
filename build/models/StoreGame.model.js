"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StoreGame = void 0;
var mongoose_1 = require("mongoose");
var StoreGameSchema = new mongoose_1.Schema({
    storeId: {
        type: mongoose_1.Schema.Types.ObjectId,
        required: true,
    },
    gameId: {
        type: mongoose_1.Schema.Types.ObjectId,
        required: true,
    },
    status: {
        type: Boolean,
        default: true,
    },
}, {
    timestamps: true,
});
StoreGameSchema.statics.build = function (attrs) {
    return new StoreGame(attrs);
};
var StoreGame = (0, mongoose_1.model)('StoreGame', StoreGameSchema, 'storeGames');
exports.StoreGame = StoreGame;

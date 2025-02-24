"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Favourite = void 0;
var mongoose_1 = require("mongoose");
var FavouriteSchema = new mongoose_1.Schema({
    playerId: {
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
FavouriteSchema.statics.build = function (attrs) {
    return new Favourite(attrs);
};
var Favourite = (0, mongoose_1.model)('Favourite', FavouriteSchema, 'favourites');
exports.Favourite = Favourite;

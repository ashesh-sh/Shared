"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GameAsset = void 0;
var mongoose_1 = require("mongoose");
var types_1 = require("../types");
var GameAssetSchema = new mongoose_1.Schema({
    gameId: {
        type: mongoose_1.Schema.Types.ObjectId,
        required: true,
    },
    platform: {
        type: String,
        enum: types_1.GamePlatform,
    },
    path: {
        type: String,
        required: true,
    },
    version: {
        type: Number,
    },
    language: {
        type: String,
        enum: types_1.Language,
        default: types_1.Language.english,
    },
    createdBy: {
        type: mongoose_1.Schema.Types.ObjectId,
    },
    updatedBy: {
        type: mongoose_1.Schema.Types.ObjectId,
    },
}, {
    timestamps: true,
});
GameAssetSchema.statics.build = function (attrs) {
    return new GameAsset(attrs);
};
var GameAsset = (0, mongoose_1.model)('GameAsset', GameAssetSchema, 'gameAssets');
exports.GameAsset = GameAsset;

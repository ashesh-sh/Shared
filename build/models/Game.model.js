"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Game = void 0;
var mongoose_1 = require("mongoose");
var types_1 = require("../types");
var GameSchema = new mongoose_1.Schema({
    name: {
        type: String,
        required: true,
    },
    slug: {
        type: String,
        required: true,
    },
    description: {
        type: String,
    },
    played: {
        type: Number,
        default: 0,
    },
    isHot: {
        type: Boolean,
        default: false,
    },
    newGame: {
        type: Boolean,
        default: false,
    },
    status: {
        type: Boolean,
        default: true,
    },
    isDeleted: {
        type: Boolean,
        default: false,
    },
    order: {
        type: Number,
    },
    developmentStatus: {
        type: String,
        enum: types_1.DevelopmentStatus,
        default: types_1.DevelopmentStatus.development,
    },
    multiplierWeightsJSON: {
        type: mongoose_1.Schema.Types.Mixed,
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
GameSchema.statics.build = function (attrs) {
    return new Game(attrs);
};
var Game = (0, mongoose_1.model)('Game', GameSchema, 'games');
exports.Game = Game;

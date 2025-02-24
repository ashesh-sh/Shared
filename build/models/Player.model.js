"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Player = void 0;
var mongoose_1 = require("mongoose");
var types_1 = require("../types");
var PlayerSchema = new mongoose_1.Schema({
    name: {
        type: String,
        required: false,
    },
    username: {
        type: String,
        required: true,
    },
    password: {
        type: String,
        required: true,
    },
    phoneNumber: {
        type: String,
    },
    email: {
        type: String,
    },
    countryCode: {
        type: String,
    },
    isGuest: {
        type: Boolean,
    },
    status: {
        type: Boolean,
        default: true,
    },
    isDeleted: {
        type: Boolean,
        default: false,
    },
    balance: {
        type: Number,
        default: 0,
    },
    cryptoBalance: {
        type: mongoose_1.Types.Decimal128,
        default: 0,
    },
    regSource: {
        type: String,
        default: types_1.PlayerRegSource.affiliate,
        enum: types_1.PlayerRegSource,
    },
    won: {
        type: Number,
        default: 0,
    },
    spent: {
        type: Number,
        default: 0,
    },
    totalWon: {
        type: Number,
        default: 0,
    },
    totalSpent: {
        type: Number,
        default: 0,
    },
    bonusAmount: {
        type: Number,
        default: 0,
    },
    grandJPWon: {
        type: Number,
        default: 0,
    },
    grandJPWonCount: {
        type: Number,
        default: 0,
    },
    miniJPWon: {
        type: Number,
        default: 0,
    },
    miniJPWonCount: {
        type: Number,
        default: 0,
    },
    generalWon: {
        type: Number,
        default: 0,
    },
    generalWonCount: {
        type: Number,
        default: 0,
    },
    settingId: {
        type: mongoose_1.Schema.Types.ObjectId,
        required: true,
    },
    deviceIds: [{ type: String }],
    isOnline: {
        type: Boolean,
        default: false,
    },
    isPlaying: {
        type: Boolean,
        default: false,
    },
    lastLogin: {
        type: Date,
    },
    socketId: {
        type: String,
    },
    createdBy: {
        type: mongoose_1.Schema.Types.ObjectId,
    },
    updatedBy: {
        type: mongoose_1.Schema.Types.ObjectId,
    },
}, {
    timestamps: true,
    toJSON: {
        transform: function (_doc, ret) {
            delete ret.password;
        },
    },
});
PlayerSchema.statics.build = function (attrs) {
    return new Player(attrs);
};
var Player = (0, mongoose_1.model)('Player', PlayerSchema, 'players');
exports.Player = Player;

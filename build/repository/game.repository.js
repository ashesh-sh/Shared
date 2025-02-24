"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateJackpotMachineRecord = exports.getJackpotMachineRecord = exports.createJackpotMachineRecords = exports.getStoreGame = exports.updateStoreGame = exports.listStoreGame = exports.createStoreGame = exports.getGameVersion = exports.updateSpin = exports.getSpin = exports.updateGameVersion = exports.toggleNewGame = exports.toggleHotGame = exports.toggleGameStatus = exports.toggleFavoriteGame = exports.listAllGamesForPlayer = exports.listAllGames = exports.getFreeGame = exports.updateFreeGame = exports.createFreeGame = exports.getGameById = exports.getActiveGamePlay = exports.updateActiveGamePlay = exports.createGameTransaction = exports.findGameBySlug = exports.findGameById = exports.updateGame = exports.createGame = void 0;
var models_1 = require("../models");
var models_2 = require("../models");
var mongoose_1 = require("mongoose");
var queryAggregator_1 = require("../utility/queryAggregator");
var models_3 = require("../models");
var createGame = function (data) { return __awaiter(void 0, void 0, void 0, function () {
    var game, error_1;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                game = models_2.Game.build(data);
                return [4 /*yield*/, game.save()];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                error_1 = _a.sent();
                throw error_1;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.createGame = createGame;
var updateGame = function (id, data) { return __awaiter(void 0, void 0, void 0, function () {
    var error_2;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, models_2.Game.findByIdAndUpdate(id, data, { new: true })];
            case 1: return [2 /*return*/, (_a.sent())];
            case 2:
                error_2 = _a.sent();
                throw error_2;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.updateGame = updateGame;
var findGameById = function (id) { return __awaiter(void 0, void 0, void 0, function () {
    var error_3;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, models_2.Game.findById(id)];
            case 1: return [2 /*return*/, (_a.sent())];
            case 2:
                error_3 = _a.sent();
                throw error_3;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.findGameById = findGameById;
var findGameBySlug = function (slug) { return __awaiter(void 0, void 0, void 0, function () {
    var error_4;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, models_2.Game.findOne({ slug: slug })];
            case 1: return [2 /*return*/, (_a.sent())];
            case 2:
                error_4 = _a.sent();
                throw error_4;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.findGameBySlug = findGameBySlug;
var createGameTransaction = function (data) { return __awaiter(void 0, void 0, void 0, function () {
    var session, gameTransaction, trx, error_5;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, (0, mongoose_1.startSession)()];
            case 1:
                session = _a.sent();
                session.startTransaction();
                _a.label = 2;
            case 2:
                _a.trys.push([2, 6, , 9]);
                gameTransaction = models_1.GameTransaction.build(data);
                return [4 /*yield*/, gameTransaction.save({ session: session })];
            case 3:
                trx = _a.sent();
                return [4 /*yield*/, session.commitTransaction()];
            case 4:
                _a.sent();
                return [4 /*yield*/, session.endSession()];
            case 5:
                _a.sent();
                return [2 /*return*/, trx];
            case 6:
                error_5 = _a.sent();
                return [4 /*yield*/, session.abortTransaction()];
            case 7:
                _a.sent();
                return [4 /*yield*/, session.endSession()];
            case 8:
                _a.sent();
                throw error_5;
            case 9: return [2 /*return*/];
        }
    });
}); };
exports.createGameTransaction = createGameTransaction;
var updateActiveGamePlay = function (data) { return __awaiter(void 0, void 0, void 0, function () {
    var options, error_6;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                options = { upsert: true, returnOriginal: false };
                return [4 /*yield*/, models_2.ActiveGamePlay.findOneAndUpdate({ playerId: data.playerId }, { $set: data }, options)];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                error_6 = _a.sent();
                throw error_6;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.updateActiveGamePlay = updateActiveGamePlay;
var getActiveGamePlay = function (playerId) { return __awaiter(void 0, void 0, void 0, function () {
    var error_7;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, models_2.ActiveGamePlay.findOne({ playerId: playerId })];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                error_7 = _a.sent();
                throw error_7;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.getActiveGamePlay = getActiveGamePlay;
var getGameById = function (gameId) { return __awaiter(void 0, void 0, void 0, function () {
    var error_8;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, models_2.Game.findById(gameId)];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                error_8 = _a.sent();
                throw error_8;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.getGameById = getGameById;
var createFreeGame = function (data) { return __awaiter(void 0, void 0, void 0, function () {
    var error_9;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, models_2.SlotFreeBonus.create(data)];
            case 1: return [2 /*return*/, (_a.sent())];
            case 2:
                error_9 = _a.sent();
                throw error_9;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.createFreeGame = createFreeGame;
var updateFreeGame = function (id, data) { return __awaiter(void 0, void 0, void 0, function () {
    var error_10;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, models_2.SlotFreeBonus.findByIdAndUpdate(id, data, { new: true })];
            case 1: return [2 /*return*/, (_a.sent())];
            case 2:
                error_10 = _a.sent();
                throw error_10;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.updateFreeGame = updateFreeGame;
var getFreeGame = function (freeTransactionId) { return __awaiter(void 0, void 0, void 0, function () {
    var error_11;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, models_2.SlotFreeBonus.findById(freeTransactionId)];
            case 1: return [2 /*return*/, (_a.sent())];
            case 2:
                error_11 = _a.sent();
                throw error_11;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.getFreeGame = getFreeGame;
var listAllGames = function (defaultProjection, searchText, pagination) { return __awaiter(void 0, void 0, void 0, function () {
    var baseQuery, err_1;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                baseQuery = models_2.Game.aggregate([
                    {
                        $match: __assign({}, (searchText && {
                            $or: [
                                {
                                    name: { $regex: searchText, $options: 'i' },
                                },
                                {
                                    slug: { $regex: searchText, $options: 'i' },
                                },
                                {
                                    description: { $regex: searchText, $options: 'i' },
                                },
                            ],
                        })),
                    },
                    {
                        $project: defaultProjection,
                    },
                ]);
                if (!pagination) {
                    pagination = { offset: 0, limit: 200 };
                }
                return [4 /*yield*/, (0, queryAggregator_1.queryAggregator)(models_2.Game, baseQuery, pagination)];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                err_1 = _a.sent();
                throw err_1;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.listAllGames = listAllGames;
var listAllGamesForPlayer = function (playerId, sort) { return __awaiter(void 0, void 0, void 0, function () {
    var err_2;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                sort = sort || [{ createdAt: 1 }];
                return [4 /*yield*/, models_2.Game.aggregate([
                        {
                            $lookup: {
                                from: 'favourites',
                                let: { gameId: '$_id', playerId: playerId },
                                pipeline: [
                                    {
                                        $match: {
                                            $expr: {
                                                $and: [
                                                    { $eq: ['$gameId', '$$gameId'] },
                                                    { $eq: ['$playerId', '$$playerId'] },
                                                    { $eq: ['$status', true] },
                                                ],
                                            },
                                        },
                                    },
                                    {
                                        $project: {
                                            _id: 0,
                                            gameId: 1,
                                            isFavourite: { $literal: true },
                                        },
                                    },
                                ],
                                as: 'favouriteGames',
                            },
                        },
                        {
                            $project: {
                                _id: 0,
                                name: 1,
                                gameId: '$_id',
                                slug: 1,
                                isHot: 1,
                                newGame: 1,
                                status: 1,
                                createdAt: 1,
                                order: 1,
                                isFavourite: {
                                    $cond: {
                                        if: { $gt: [{ $size: '$favouriteGames' }, 0] },
                                        then: true,
                                        else: false,
                                    },
                                },
                            },
                        },
                        { $sort: Object.assign.apply(Object, __spreadArray([{}], sort, false)) },
                    ])];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                err_2 = _a.sent();
                throw err_2;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.listAllGamesForPlayer = listAllGamesForPlayer;
var toggleFavoriteGame = function (data) { return __awaiter(void 0, void 0, void 0, function () {
    var error_12;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, models_2.Favourite.findOneAndUpdate({ playerId: data.playerId, gameId: data.gameId }, { status: data.status }, { upsert: true, new: true })];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                error_12 = _a.sent();
                throw error_12;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.toggleFavoriteGame = toggleFavoriteGame;
var toggleGameStatus = function (id, status) { return __awaiter(void 0, void 0, void 0, function () {
    var err_3;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, models_2.Game.findByIdAndUpdate(id, { status: status }, { new: true })];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                err_3 = _a.sent();
                throw err_3;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.toggleGameStatus = toggleGameStatus;
var toggleHotGame = function (id, isHot) { return __awaiter(void 0, void 0, void 0, function () {
    var err_4;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, models_2.Game.findByIdAndUpdate(id, { isHot: isHot }, { new: true })];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                err_4 = _a.sent();
                throw err_4;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.toggleHotGame = toggleHotGame;
var toggleNewGame = function (id, newGame) { return __awaiter(void 0, void 0, void 0, function () {
    var err_5;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, models_2.Game.findByIdAndUpdate(id, { newGame: newGame }, { new: true })];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                err_5 = _a.sent();
                throw err_5;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.toggleNewGame = toggleNewGame;
var updateGameVersion = function (data) { return __awaiter(void 0, void 0, void 0, function () {
    var err_6;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, models_2.PlatformVersion.updateMany({}, data, { upsert: true })];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                err_6 = _a.sent();
                throw err_6;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.updateGameVersion = updateGameVersion;
var getSpin = function (id, spinType) { return __awaiter(void 0, void 0, void 0, function () {
    var err_7;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, models_2.SpinTime.findOne({ playerId: id, spinType: spinType })];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                err_7 = _a.sent();
                throw err_7;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.getSpin = getSpin;
var updateSpin = function (data) { return __awaiter(void 0, void 0, void 0, function () {
    var err_8;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, models_2.SpinTime.findOneAndUpdate({ playerId: data.playerId, spinType: data.spinType }, data, {
                        new: true,
                        upsert: true,
                    })];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                err_8 = _a.sent();
                throw err_8;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.updateSpin = updateSpin;
var getGameVersion = function () { return __awaiter(void 0, void 0, void 0, function () {
    var error_13;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, models_2.PlatformVersion.findOne({})];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                error_13 = _a.sent();
                throw error_13;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.getGameVersion = getGameVersion;
var createStoreGame = function (data, session) { return __awaiter(void 0, void 0, void 0, function () {
    var err_9;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, models_3.StoreGame.insertMany(data, { session: session })];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                err_9 = _a.sent();
                throw err_9;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.createStoreGame = createStoreGame;
var listStoreGame = function (filter, pagination, sort) { return __awaiter(void 0, void 0, void 0, function () {
    var err_10;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                filter = filter || {};
                sort = sort || [{ 'game.createdAt': -1 }];
                return [4 /*yield*/, models_3.StoreGame.aggregate([
                        {
                            $lookup: {
                                from: 'games',
                                localField: 'gameId',
                                foreignField: '_id',
                                as: 'game',
                            },
                        },
                        {
                            $unwind: {
                                path: '$game',
                                preserveNullAndEmptyArrays: false,
                            },
                        },
                        { $match: filter },
                        {
                            $project: {
                                _id: 1,
                                gameId: 1,
                                storeId: 1,
                                status: 1,
                                game: {
                                    _id: 1,
                                    name: 1,
                                    slug: 1,
                                    isHot: 1,
                                    newGame: 1,
                                    status: 1,
                                    description: 1,
                                    createdAt: 1,
                                    order: 1,
                                },
                            },
                        },
                        { $sort: Object.assign.apply(Object, __spreadArray([{}], sort, false)) },
                    ])];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                err_10 = _a.sent();
                throw err_10;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.listStoreGame = listStoreGame;
var updateStoreGame = function (gameIds, status, storeIds) { return __awaiter(void 0, void 0, void 0, function () {
    var err_11;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, models_3.StoreGame.updateMany(__assign(__assign({}, (storeIds && storeIds.length && { storeId: { $in: storeIds } })), { gameId: { $in: gameIds } }), { status: status })];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                err_11 = _a.sent();
                throw err_11;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.updateStoreGame = updateStoreGame;
var getStoreGame = function (storeId, gameId, status) { return __awaiter(void 0, void 0, void 0, function () {
    var err_12;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, models_3.StoreGame.findOne({ storeId: storeId, gameId: gameId })];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                err_12 = _a.sent();
                throw err_12;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.getStoreGame = getStoreGame;
var createJackpotMachineRecords = function (data) { return __awaiter(void 0, void 0, void 0, function () {
    var record, err_13;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                record = models_2.JackpotMachineRecord.build(data);
                return [4 /*yield*/, record.save()];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                err_13 = _a.sent();
                throw err_13;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.createJackpotMachineRecords = createJackpotMachineRecords;
var getJackpotMachineRecord = function (playerId) { return __awaiter(void 0, void 0, void 0, function () {
    var err_14;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, models_2.JackpotMachineRecord.findOne({ playerId: playerId }).sort({ createdAt: -1 })];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                err_14 = _a.sent();
                throw err_14;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.getJackpotMachineRecord = getJackpotMachineRecord;
var updateJackpotMachineRecord = function (_id, playerId, session) { return __awaiter(void 0, void 0, void 0, function () {
    var err_15;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, models_2.JackpotMachineRecord.updateMany({ _id: _id, playerId: playerId }, { hasTaken: true }, { session: session })];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                err_15 = _a.sent();
                throw err_15;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.updateJackpotMachineRecord = updateJackpotMachineRecord;

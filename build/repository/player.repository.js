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
exports.getPlayerXpByType = exports.getPlayerXp = exports.getPlayerXpById = exports.listPlayerXpLeader = exports.redeemPlayerXp = exports.updatePlayerXp = exports.createPlayerXp = exports.updateCryptoTransaction = exports.findCryptoTransactionById = exports.createCryptoTransaction = exports.updatePlayerCryptoBalance = exports.getPlayerLoginSince = exports.destroyPlayerLoginLog = exports.getPlayerLoginLog = exports.createPlayerLoginLog = exports.findPlayerByDeviceId = exports.togglePlayerStatus = exports.updatePlayerLastLogin = exports.listPlayers = exports.updatePlayerPassword = exports.getAveragePlayerTransaction = exports.createPlayerTransaction = exports.findPlayerByPhoneNumber = exports.findPlayerByEmail = exports.findPlayerByUsername = exports.findPlayerWithSettingsManager = exports.createPlayer = exports.updatePlayer = exports.updatePlayerBalance = exports.findPlayerById = void 0;
var models_1 = require("../models");
var types_1 = require("../types");
var queryAggregator_1 = require("../utility/queryAggregator");
var findPlayerById = function (id) {
    try {
        return models_1.Player.findById(id);
    }
    catch (error) {
        throw error;
    }
};
exports.findPlayerById = findPlayerById;
var updatePlayerBalance = function (id, balance, session) { return __awaiter(void 0, void 0, void 0, function () {
    var error_1;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, models_1.Player.findByIdAndUpdate(id, { balance: balance }, { new: true, session: session })];
            case 1: return [2 /*return*/, (_a.sent())];
            case 2:
                error_1 = _a.sent();
                throw error_1;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.updatePlayerBalance = updatePlayerBalance;
var updatePlayer = function (id, data) { return __awaiter(void 0, void 0, void 0, function () {
    var error_2;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, models_1.Player.findByIdAndUpdate(id, data, { new: true })];
            case 1: return [2 /*return*/, (_a.sent())];
            case 2:
                error_2 = _a.sent();
                return [3 /*break*/, 3];
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.updatePlayer = updatePlayer;
var createPlayer = function (data, session) { return __awaiter(void 0, void 0, void 0, function () {
    var player, error_3;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                player = models_1.Player.build(data);
                return [4 /*yield*/, player.save({ session: session })];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                error_3 = _a.sent();
                throw error_3;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.createPlayer = createPlayer;
var findPlayerWithSettingsManager = function (id) {
    try {
        return models_1.Player.aggregate([
            {
                $match: {
                    _id: id,
                },
            },
            {
                $lookup: {
                    from: 'settings',
                    localField: 'settingId',
                    foreignField: '_id',
                    as: 'settings',
                },
            },
            {
                $lookup: {
                    from: 'admins',
                    localField: 'createdBy',
                    foreignField: '_id',
                    as: 'store',
                },
            },
            {
                $unwind: {
                    path: '$settings',
                    preserveNullAndEmptyArrays: true,
                },
            },
            {
                $unwind: {
                    path: '$store',
                    preserveNullAndEmptyArrays: true,
                },
            },
            {
                $project: {
                    _id: 1,
                    username: 1,
                    balance: 1,
                    cryptoBalance: 1,
                    status: 1,
                    lastLogin: 1,
                    createdBy: 1,
                    settings: 1,
                    store: {
                        _id: 1,
                        username: 1,
                        totalSpent: 1,
                        totalRedeem: 1,
                    },
                },
            },
        ]);
    }
    catch (error) {
        throw error;
    }
};
exports.findPlayerWithSettingsManager = findPlayerWithSettingsManager;
var findPlayerByUsername = function (username) {
    try {
        return models_1.Player.findOne({ username: username, status: true });
    }
    catch (error) {
        throw error;
    }
};
exports.findPlayerByUsername = findPlayerByUsername;
var findPlayerByEmail = function (email) {
    try {
        return models_1.Player.findOne({ email: email });
    }
    catch (error) {
        throw error;
    }
};
exports.findPlayerByEmail = findPlayerByEmail;
var findPlayerByPhoneNumber = function (phoneNumber, countryCode) {
    try {
        return models_1.Player.findOne({ phoneNumber: phoneNumber, status: true, countryCode: countryCode });
    }
    catch (error) {
        throw error;
    }
};
exports.findPlayerByPhoneNumber = findPlayerByPhoneNumber;
var createPlayerTransaction = function (data, session) { return __awaiter(void 0, void 0, void 0, function () {
    var trx, error_4;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 3, , 4]);
                return [4 /*yield*/, models_1.Admin.findByIdAndUpdate(data.adminId, {
                        $inc: {
                            totalRecharged: data.transactionType == types_1.TransactionType.recharge ? data.transactionAmount : 0,
                            totalRedeemed: data.transactionType == types_1.TransactionType.redeem ? data.transactionAmount : 0,
                            balance: data.transactionType == types_1.TransactionType.redeem ? data.transactionAmount : -data.transactionAmount,
                            cryptoBalance: data.remark == 'CRYPTO' ? data.transactionAmount : 0,
                            // holdBalance: data.remark == 'CRYPTO' ? -data.
                        },
                    }, { session: session })];
            case 1:
                _a.sent();
                trx = models_1.PlayerTransaction.build(data);
                return [4 /*yield*/, trx.save({ session: session })];
            case 2: return [2 /*return*/, _a.sent()];
            case 3:
                error_4 = _a.sent();
                throw error_4;
            case 4: return [2 /*return*/];
        }
    });
}); };
exports.createPlayerTransaction = createPlayerTransaction;
var getAveragePlayerTransaction = function (id) { return __awaiter(void 0, void 0, void 0, function () {
    return __generator(this, function (_a) {
        try {
            return [2 /*return*/, models_1.PlayerTransaction.aggregate([
                    {
                        $match: {
                            playerId: id,
                            transactionType: types_1.TransactionType.recharge,
                        },
                    },
                    {
                        $sort: { createdAt: -1 },
                    },
                    {
                        $limit: 5,
                    },
                    {
                        $group: {
                            _id: '$playerId',
                            average: { $avg: '$transactionAmount' },
                        },
                    },
                ])];
        }
        catch (error) {
            throw error;
        }
        return [2 /*return*/];
    });
}); };
exports.getAveragePlayerTransaction = getAveragePlayerTransaction;
var updatePlayerPassword = function (id, password) { return __awaiter(void 0, void 0, void 0, function () {
    var error_5;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, models_1.Player.findByIdAndUpdate(id, { password: password }, { new: true })];
            case 1: return [2 /*return*/, (_a.sent())];
            case 2:
                error_5 = _a.sent();
                throw error_5;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.updatePlayerPassword = updatePlayerPassword;
var listPlayers = function (filter, pagination, sort) { return __awaiter(void 0, void 0, void 0, function () {
    var baseQuery, error_6;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                filter = filter || {};
                sort = sort || [{ createdAt: -1 }];
                baseQuery = models_1.Player.aggregate([
                    {
                        $match: filter,
                    },
                    {
                        $lookup: {
                            from: 'admins',
                            localField: 'createdBy',
                            foreignField: '_id',
                            as: 'manager',
                        },
                    },
                    {
                        $unwind: {
                            path: '$manager',
                            preserveNullAndEmptyArrays: false,
                        },
                    },
                    {
                        $project: {
                            _id: 1,
                            manager: '$manager.username',
                            username: 1,
                            balance: 1,
                            lastLogin: 1,
                            status: 1,
                            accountType: 1,
                            createdBy: 1,
                            createdAt: 1,
                        },
                    },
                    {
                        $sort: Object.assign.apply(Object, __spreadArray([{}], sort, false)),
                    },
                ]);
                return [4 /*yield*/, (0, queryAggregator_1.queryAggregator)(models_1.Player, baseQuery, pagination)];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                error_6 = _a.sent();
                throw error_6;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.listPlayers = listPlayers;
var updatePlayerLastLogin = function (id) { return __awaiter(void 0, void 0, void 0, function () {
    var error_7;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, models_1.Player.findByIdAndUpdate(id, { lastLogin: Date.now() }, { new: true })];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                error_7 = _a.sent();
                throw error_7;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.updatePlayerLastLogin = updatePlayerLastLogin;
var togglePlayerStatus = function (id, status) { return __awaiter(void 0, void 0, void 0, function () {
    var err_1;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, models_1.Player.findByIdAndUpdate(id, { status: status }, { new: true })];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                err_1 = _a.sent();
                throw err_1;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.togglePlayerStatus = togglePlayerStatus;
var findPlayerByDeviceId = function (deviceId) { return __awaiter(void 0, void 0, void 0, function () {
    var err_2;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, models_1.Player.findOne({
                        deviceIds: { $in: [deviceId] },
                    })];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                err_2 = _a.sent();
                throw err_2;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.findPlayerByDeviceId = findPlayerByDeviceId;
var createPlayerLoginLog = function (data) { return __awaiter(void 0, void 0, void 0, function () {
    var playerLog, error_8;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                playerLog = models_1.PlayerLoginLog.build(data);
                return [4 /*yield*/, playerLog.save()];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                error_8 = _a.sent();
                throw error_8;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.createPlayerLoginLog = createPlayerLoginLog;
var getPlayerLoginLog = function () {
    var args_1 = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        args_1[_i] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([], args_1, true), void 0, function (filter) {
        var error_9;
        if (filter === void 0) { filter = {}; }
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _a.trys.push([0, 2, , 3]);
                    return [4 /*yield*/, models_1.PlayerLoginLog.find(filter)];
                case 1: return [2 /*return*/, _a.sent()];
                case 2:
                    error_9 = _a.sent();
                    throw error_9;
                case 3: return [2 /*return*/];
            }
        });
    });
};
exports.getPlayerLoginLog = getPlayerLoginLog;
var destroyPlayerLoginLog = function () {
    var args_1 = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        args_1[_i] = arguments[_i];
    }
    return __awaiter(void 0, __spreadArray([], args_1, true), void 0, function (filter) {
        var error_10;
        if (filter === void 0) { filter = {}; }
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _a.trys.push([0, 2, , 3]);
                    return [4 /*yield*/, models_1.PlayerLoginLog.deleteMany(filter)];
                case 1: return [2 /*return*/, _a.sent()];
                case 2:
                    error_10 = _a.sent();
                    throw error_10;
                case 3: return [2 /*return*/];
            }
        });
    });
};
exports.destroyPlayerLoginLog = destroyPlayerLoginLog;
var getPlayerLoginSince = function (playerId, latSpinDate) { return __awaiter(void 0, void 0, void 0, function () {
    var error_11;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, models_1.PlayerLoginLog.aggregate([
                        // Match logs within the past 7 days
                        {
                            $match: {
                                playerId: playerId,
                                createdAt: {
                                    $gte: new Date(latSpinDate),
                                },
                            },
                        },
                        // Group by playerId and login date
                        {
                            $group: {
                                _id: { playerId: '$playerId', date: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } } },
                            },
                        },
                        // Group by playerId and collect all login dates
                        {
                            $group: {
                                _id: '$_id.playerId',
                                loginDates: { $addToSet: '$_id.date' },
                            },
                        },
                        // Add a field with the count of unique login dates
                        {
                            $project: {
                                _id: 1,
                                loginDates: 1,
                                count: { $size: '$loginDates' },
                            },
                        },
                    ])];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                error_11 = _a.sent();
                throw error_11;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.getPlayerLoginSince = getPlayerLoginSince;
var updatePlayerCryptoBalance = function (id, cryptoBalance, session) { return __awaiter(void 0, void 0, void 0, function () {
    var error_12;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, models_1.Player.findByIdAndUpdate(id, { cryptoBalance: cryptoBalance }, { new: true, session: session })];
            case 1: return [2 /*return*/, (_a.sent())];
            case 2:
                error_12 = _a.sent();
                throw error_12;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.updatePlayerCryptoBalance = updatePlayerCryptoBalance;
var createCryptoTransaction = function (data, session) { return __awaiter(void 0, void 0, void 0, function () {
    var trx, error_13;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                trx = models_1.CryptoTransaction.build(data);
                return [4 /*yield*/, trx.save({ session: session })];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                error_13 = _a.sent();
                throw error_13;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.createCryptoTransaction = createCryptoTransaction;
var findCryptoTransactionById = function (id) { return __awaiter(void 0, void 0, void 0, function () {
    var error_14;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, models_1.CryptoTransaction.findById(id)];
            case 1: return [2 /*return*/, (_a.sent())];
            case 2:
                error_14 = _a.sent();
                throw error_14;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.findCryptoTransactionById = findCryptoTransactionById;
var updateCryptoTransaction = function (id, data, session) { return __awaiter(void 0, void 0, void 0, function () {
    var error_15;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, models_1.CryptoTransaction.findByIdAndUpdate(id, data, { new: true, session: session })];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                error_15 = _a.sent();
                throw error_15;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.updateCryptoTransaction = updateCryptoTransaction;
var createPlayerXp = function (data, session) { return __awaiter(void 0, void 0, void 0, function () {
    var playerXp, error_16;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                playerXp = models_1.PlayerXp.build(data);
                return [4 /*yield*/, playerXp.save({ session: session })];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                error_16 = _a.sent();
                throw error_16;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.createPlayerXp = createPlayerXp;
var updatePlayerXp = function (playerId, data, session) { return __awaiter(void 0, void 0, void 0, function () {
    var error_17;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, models_1.PlayerXp.updateMany({ playerId: playerId }, data)];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                error_17 = _a.sent();
                throw error_17;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.updatePlayerXp = updatePlayerXp;
var redeemPlayerXp = function (playerId, session) { return __awaiter(void 0, void 0, void 0, function () {
    var error_18;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, models_1.PlayerXp.updateMany({ playerId: playerId }, { isUsed: true, status: types_1.PlayerXpStatus.used })];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                error_18 = _a.sent();
                throw error_18;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.redeemPlayerXp = redeemPlayerXp;
var listPlayerXpLeader = function (filter, sort, pagination) { return __awaiter(void 0, void 0, void 0, function () {
    var err_3;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                filter = filter || {};
                sort = [{ totalXp: -1 }];
                pagination = pagination || { limit: 20, offset: 0 };
                return [4 /*yield*/, models_1.PlayerXp.aggregate([
                        {
                            $match: filter,
                        },
                        {
                            $lookup: {
                                from: 'players',
                                localField: 'playerId',
                                foreignField: '_id',
                                as: 'player',
                            },
                        },
                        {
                            $unwind: {
                                path: '$player',
                                preserveNullAndEmptyArrays: false,
                            },
                        },
                        {
                            $match: {
                                'player.isGuest': { $nin: [true] },
                            },
                        },
                        {
                            $group: {
                                _id: '$playerId',
                                totalXp: { $sum: { $toDouble: '$transactionXp' } },
                                playerName: { $first: '$player.username' },
                            },
                        },
                        {
                            $project: {
                                _id: 1,
                                playerName: 1,
                                totalXp: 1,
                            },
                        },
                        {
                            $limit: pagination.limit,
                        },
                        {
                            $skip: pagination.offset,
                        },
                        {
                            $sort: Object.assign.apply(Object, __spreadArray([{}], sort, false)),
                        },
                    ])];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                err_3 = _a.sent();
                throw err_3;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.listPlayerXpLeader = listPlayerXpLeader;
var getPlayerXpById = function (playerId, filter, session) { return __awaiter(void 0, void 0, void 0, function () {
    var result;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                filter = filter || {};
                return [4 /*yield*/, models_1.PlayerXp.aggregate([
                        {
                            $match: __assign({ playerId: playerId, status: 'active' }, filter),
                        },
                        {
                            $group: {
                                _id: '$playerId',
                                totalXp: { $sum: '$transactionXp' },
                            },
                        },
                    ], { session: session })];
            case 1:
                result = _a.sent();
                return [2 /*return*/, result.length > 0 ? result[0] : { _id: playerId, totalXp: 0 }];
        }
    });
}); };
exports.getPlayerXpById = getPlayerXpById;
var getPlayerXp = function (filter, sort, pagination) { return __awaiter(void 0, void 0, void 0, function () {
    return __generator(this, function (_a) {
        filter = filter || {};
        sort = [{ createdAt: -1 }];
        pagination = pagination || { limit: 20, offset: 0 };
        return [2 /*return*/, models_1.PlayerXp.aggregate([
                {
                    $match: filter,
                },
                {
                    $project: {
                        _id: 1,
                        playerId: 1,
                        xpBefore: 1,
                        transactionXp: { $toDouble: '$transactionXp' },
                        xpAfter: 1,
                        source: 1,
                        isUsed: 1,
                        status: 1,
                        createdAt: 1,
                    },
                },
                {
                    $limit: pagination.limit,
                },
                {
                    $skip: pagination.offset,
                },
                {
                    $sort: Object.assign.apply(Object, __spreadArray([{}], sort, false)),
                },
            ])];
    });
}); };
exports.getPlayerXp = getPlayerXp;
var getPlayerXpByType = function (filter, sort) { return __awaiter(void 0, void 0, void 0, function () {
    return __generator(this, function (_a) {
        filter = filter || {};
        sort = [{ totalXp: -1 }];
        return [2 /*return*/, models_1.PlayerXp.aggregate([
                {
                    $match: filter,
                },
                {
                    $group: {
                        _id: {
                            playerId: '$playerId',
                            source: '$source',
                        },
                        totalXp: { $sum: '$transactionXp' },
                        source: { $first: '$source' },
                    },
                },
                {
                    $sort: Object.assign.apply(Object, __spreadArray([{}], sort, false)),
                },
            ])];
    });
}); };
exports.getPlayerXpByType = getPlayerXpByType;

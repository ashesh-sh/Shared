"use strict";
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
exports.playerWalletTransactionReport = exports.adminWalletTransactionReport = exports.cryptoTransactionReport = exports.gameReportNew = exports.storePlayerReport = exports.getAdminGameRecord = exports.getPlayerGameTransaction = exports.adminReport = exports.gameReport = exports.storeOverallReport = exports.playerTransactionReport = exports.adminTransactionReport = exports.storeWiseReport = void 0;
var types_1 = require("../types");
var models_1 = require("../models");
var queryAggregator_1 = require("../utility/queryAggregator");
var storeWiseReport = function (filer, pagination, sort) { return __awaiter(void 0, void 0, void 0, function () {
    var baseQuery, err_1;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                filer = filer || {};
                sort = sort || [{ createdAt: -1 }];
                baseQuery = models_1.PlayerTransaction.aggregate([
                    {
                        $lookup: {
                            from: 'admins',
                            localField: 'adminId',
                            foreignField: '_id',
                            as: 'adminDetail',
                        },
                    },
                    {
                        $unwind: '$adminDetail',
                    },
                    {
                        $match: filer,
                    },
                    {
                        $group: {
                            _id: '$adminId',
                            totalRecharged: {
                                $sum: {
                                    $cond: [{ $eq: ['$transactionType', types_1.TransactionType.recharge] }, '$transactionAmount', 0],
                                },
                            },
                            totalRedeem: {
                                $sum: {
                                    $cond: [{ $eq: ['$transactionType', types_1.TransactionType.redeem] }, '$transactionAmount', 0],
                                },
                            },
                            adminDetail: { $first: '$adminDetail' },
                        },
                    },
                    {
                        $project: {
                            username: '$adminDetail.username',
                            currentBalance: '$adminDetail.balance',
                            totalRedeem: 1,
                            totalRecharged: 1,
                            _id: 1,
                        },
                    },
                    {
                        $addFields: {
                            totalIncome: { $subtract: ['$totalRecharged', '$totalRedeem'] },
                            holding: {
                                $cond: {
                                    if: { $eq: ['$totalRecharged', 0] },
                                    then: 0,
                                    else: {
                                        $multiply: [{ $divide: [{ $subtract: ['$totalRecharged', '$totalRedeem'] }, '$totalRecharged'] }, 100],
                                    },
                                },
                            },
                        },
                    },
                    {
                        $sort: Object.assign.apply(Object, __spreadArray([{}], sort, false)),
                    },
                ]);
                return [4 /*yield*/, (0, queryAggregator_1.queryAggregator)(models_1.PlayerTransaction, baseQuery, pagination)];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                err_1 = _a.sent();
                throw err_1;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.storeWiseReport = storeWiseReport;
var adminTransactionReport = function (filter, sort, pagination) { return __awaiter(void 0, void 0, void 0, function () {
    var baseQuery, err_2;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                filter = filter || {};
                sort = sort || [{ createdAt: -1 }];
                baseQuery = models_1.AdminTransaction.aggregate([
                    {
                        $lookup: {
                            from: 'admins',
                            localField: 'accountId',
                            foreignField: '_id',
                            as: 'account',
                        },
                    },
                    {
                        $unwind: {
                            path: '$account',
                            preserveNullAndEmptyArrays: true,
                        },
                    },
                    {
                        $lookup: {
                            from: 'admins',
                            localField: 'cashierId',
                            foreignField: '_id',
                            as: 'cashier',
                        },
                    },
                    {
                        $unwind: {
                            path: '$cashier',
                            preserveNullAndEmptyArrays: true,
                        },
                    },
                    { $match: filter },
                    {
                        $project: {
                            _id: 1,
                            transactionType: 1,
                            balanceBefore: 1,
                            balanceAfter: 1,
                            transactionAmount: 1,
                            remark: 1,
                            createdAt: 1,
                            account: {
                                _id: '$account._id',
                                username: '$account.username',
                                accountType: '$cashier.accountType',
                            },
                            cashier: {
                                _id: '$cashier._id',
                                username: '$cashier.username',
                                accountType: '$cashier.accountType',
                            },
                        },
                    },
                    {
                        $addFields: {
                            recharged: {
                                $cond: [{ $eq: ['$transactionType', types_1.TransactionType.recharge] }, '$transactionAmount', 0],
                            },
                            redeemed: {
                                $cond: [{ $eq: ['$transactionType', types_1.TransactionType.redeem] }, '$transactionAmount', 0],
                            },
                        },
                    },
                    {
                        $sort: Object.assign.apply(Object, __spreadArray([{}], sort, false)),
                    },
                ]);
                return [4 /*yield*/, (0, queryAggregator_1.queryAggregator)(models_1.AdminTransaction, baseQuery, pagination)];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                err_2 = _a.sent();
                throw err_2;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.adminTransactionReport = adminTransactionReport;
var playerTransactionReport = function (filter, sort, pagination) { return __awaiter(void 0, void 0, void 0, function () {
    var baseQuery, err_3;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                filter = filter || {};
                sort = sort || [{ createdAt: -1 }];
                baseQuery = models_1.PlayerTransaction.aggregate([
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
                            preserveNullAndEmptyArrays: true,
                        },
                    },
                    {
                        $lookup: {
                            from: 'admins',
                            localField: 'adminId',
                            foreignField: '_id',
                            as: 'admin',
                        },
                    },
                    {
                        $unwind: {
                            path: '$admin',
                            preserveNullAndEmptyArrays: true,
                        },
                    },
                    { $match: filter },
                    {
                        $project: {
                            _id: 1,
                            transactionType: 1,
                            balanceBefore: 1,
                            balanceAfter: 1,
                            transactionAmount: 1,
                            remark: 1,
                            createdAt: 1,
                            player: {
                                _id: '$player._id',
                                username: '$player.username',
                            },
                            admin: {
                                _id: '$admin._id',
                                username: '$admin.username',
                                accountType: '$admin.accountType',
                            },
                        },
                    },
                    {
                        $addFields: {
                            recharged: {
                                $cond: [{ $eq: ['$transactionType', types_1.TransactionType.recharge] }, '$transactionAmount', 0],
                            },
                            redeemed: {
                                $cond: [{ $eq: ['$transactionType', types_1.TransactionType.redeem] }, '$transactionAmount', 0],
                            },
                        },
                    },
                    {
                        $sort: Object.assign.apply(Object, __spreadArray([{}], sort, false)),
                    },
                ]);
                return [4 /*yield*/, (0, queryAggregator_1.queryAggregator)(models_1.PlayerTransaction, baseQuery, pagination)];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                err_3 = _a.sent();
                throw err_3;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.playerTransactionReport = playerTransactionReport;
var storeOverallReport = function (filer, sort) { return __awaiter(void 0, void 0, void 0, function () {
    var err_4;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                filer = filer || {};
                sort = sort || [{ createdAt: -1 }];
                return [4 /*yield*/, models_1.PlayerTransaction.aggregate([
                        { $match: filer },
                        {
                            $group: {
                                _id: null,
                                totalRecharged: {
                                    $sum: {
                                        $cond: [{ $eq: ['$transactionType', types_1.TransactionType.recharge] }, '$transactionAmount', 0],
                                    },
                                },
                                totalRedeem: {
                                    $sum: {
                                        $cond: [{ $eq: ['$transactionType', types_1.TransactionType.redeem] }, '$transactionAmount', 0],
                                    },
                                },
                            },
                        },
                        {
                            $project: {
                                totalRedeem: 1,
                                totalRecharged: 1,
                                _id: 0,
                            },
                        },
                        {
                            $addFields: {
                                totalIncome: { $subtract: ['$totalRecharged', '$totalRedeem'] },
                                holding: {
                                    $cond: {
                                        if: { $eq: ['$totalRecharged', 0] },
                                        then: 0,
                                        else: {
                                            $multiply: [{ $divide: [{ $subtract: ['$totalRecharged', '$totalRedeem'] }, '$totalRecharged'] }, 100],
                                        },
                                    },
                                },
                            },
                        },
                        {
                            $sort: Object.assign.apply(Object, __spreadArray([{}], sort, false)),
                        },
                    ])];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                err_4 = _a.sent();
                throw err_4;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.storeOverallReport = storeOverallReport;
var gameReport = function (filer, sort, pagination) { return __awaiter(void 0, void 0, void 0, function () {
    var baseQuery, err_5;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                filer = filer || {};
                sort = sort || [{ createdAt: -1 }];
                baseQuery = models_1.GameTransaction.aggregate([
                    { $match: filer },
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
                            preserveNullAndEmptyArrays: true,
                        },
                    },
                    {
                        $group: {
                            _id: '$gameId',
                            totalWon: {
                                $sum: '$won',
                            },
                            totalSpent: {
                                $sum: '$spent',
                            },
                            game: { $first: '$game' },
                        },
                    },
                    {
                        $project: {
                            totalWon: 1,
                            totalSpent: 1,
                            gameName: '$game.name',
                            _id: 1,
                        },
                    },
                    {
                        $addFields: {
                            totalIncome: { $subtract: ['$totalSpent', '$totalWon'] },
                            holding: {
                                $cond: {
                                    if: { $eq: ['$totalSpent', 0] },
                                    then: 0,
                                    else: {
                                        $multiply: [{ $divide: [{ $subtract: ['$totalSpent', '$totalWon'] }, '$totalSpent'] }, 100],
                                    },
                                },
                            },
                        },
                    },
                    {
                        $sort: Object.assign.apply(Object, __spreadArray([{}], sort, false)),
                    },
                ]).allowDiskUse(true);
                return [4 /*yield*/, (0, queryAggregator_1.queryAggregator)(models_1.GameTransaction, baseQuery, pagination)];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                err_5 = _a.sent();
                throw err_5;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.gameReport = gameReport;
var adminReport = function (filer, sort, pagination) { return __awaiter(void 0, void 0, void 0, function () {
    var baseQuery, err_6;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                sort = sort || [{ holding: -1 }];
                baseQuery = models_1.AdminTransaction.aggregate([
                    {
                        $lookup: {
                            from: 'admins',
                            localField: 'cashierId',
                            foreignField: '_id',
                            as: 'cashier',
                        },
                    },
                    {
                        $unwind: {
                            path: '$cashier',
                            preserveNullAndEmptyArrays: true,
                        },
                    },
                    {
                        $match: filer,
                    },
                    {
                        $group: {
                            _id: '$cashierId',
                            totalRecharged: {
                                $sum: {
                                    $cond: [{ $eq: ['$transactionType', types_1.TransactionType.recharge] }, '$transactionAmount', 0],
                                },
                            },
                            totalRedeem: {
                                $sum: {
                                    $cond: [{ $eq: ['$transactionType', types_1.TransactionType.redeem] }, '$transactionAmount', 0],
                                },
                            },
                            cashier: { $first: '$cashier' },
                        },
                    },
                    {
                        $project: {
                            _id: 1,
                            totalRedeem: 1,
                            totalRecharged: 1,
                            remark: 1,
                            createdAt: 1,
                            cashier: {
                                _id: '$cashier._id',
                                username: '$cashier.username',
                                accountType: '$cashier.accountType',
                            },
                        },
                    },
                    {
                        $addFields: {
                            totalIncome: { $subtract: ['$totalRecharged', '$totalRedeem'] },
                            holding: {
                                $multiply: [{ $divide: [{ $subtract: ['$totalRecharged', '$totalRedeem'] }, '$totalRecharged'] }, 100],
                            },
                        },
                    },
                    {
                        $sort: Object.assign.apply(Object, __spreadArray([{}], sort, false)),
                    },
                ]);
                return [4 /*yield*/, (0, queryAggregator_1.queryAggregator)(models_1.AdminTransaction, baseQuery, pagination)];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                err_6 = _a.sent();
                throw err_6;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.adminReport = adminReport;
var getPlayerGameTransaction = function (filter, pagination, sort) { return __awaiter(void 0, void 0, void 0, function () {
    var baseQuery, err_7;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                filter = filter || {};
                sort = sort || [{ createdAt: -1 }];
                baseQuery = models_1.GameTransaction.aggregate([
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
                            preserveNullAndEmptyArrays: true,
                        },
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
                            preserveNullAndEmptyArrays: true,
                        },
                    },
                    { $match: filter },
                    {
                        $project: {
                            _id: 1,
                            spent: 1,
                            won: 1,
                            balanceBefore: 1,
                            balanceAfter: 1,
                            createdAt: 1,
                            player: {
                                _id: '$player._id',
                                username: '$player.username',
                            },
                            game: {
                                _id: '$game._id',
                                name: '$game.name',
                            },
                        },
                    },
                    {
                        $sort: Object.assign.apply(Object, __spreadArray([{}], sort, false)),
                    },
                ]);
                return [4 /*yield*/, (0, queryAggregator_1.queryAggregator)(models_1.GameTransaction, baseQuery, pagination)];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                err_7 = _a.sent();
                throw err_7;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.getPlayerGameTransaction = getPlayerGameTransaction;
var getAdminGameRecord = function (filter) { return __awaiter(void 0, void 0, void 0, function () {
    var error_1;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, models_1.GameTransaction.aggregate([
                        { $match: filter },
                        {
                            $group: {
                                _id: '$adminId',
                                totalWon: {
                                    $sum: '$won',
                                },
                                totalLoss: {
                                    $sum: '$spent',
                                },
                            },
                        },
                    ])];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                error_1 = _a.sent();
                throw error_1;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.getAdminGameRecord = getAdminGameRecord;
var storePlayerReport = function (filer, sort, pagination) { return __awaiter(void 0, void 0, void 0, function () {
    var baseQuery, err_8;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                sort = sort || [{ holding: -1 }];
                baseQuery = models_1.PlayerTransaction.aggregate([
                    {
                        $lookup: {
                            from: 'admins',
                            localField: 'adminId',
                            foreignField: '_id',
                            as: 'cashier',
                        },
                    },
                    {
                        $unwind: {
                            path: '$cashier',
                            preserveNullAndEmptyArrays: true,
                        },
                    },
                    {
                        $match: filer,
                    },
                    {
                        $group: {
                            _id: '$adminId',
                            totalRecharged: {
                                $sum: {
                                    $cond: [{ $eq: ['$transactionType', 'recharge'] }, '$transactionAmount', 0],
                                },
                            },
                            totalRedeem: {
                                $sum: {
                                    $cond: [{ $eq: ['$transactionType', 'redeem'] }, '$transactionAmount', 0],
                                },
                            },
                            cashier: { $first: '$cashier' },
                        },
                    },
                    {
                        $project: {
                            _id: 1,
                            totalRedeem: 1,
                            totalRecharged: 1,
                            remark: 1,
                            createdAt: 1,
                            cashier: {
                                _id: '$cashier._id',
                                username: '$cashier.username',
                                accountType: '$cashier.accountType',
                            },
                        },
                    },
                    {
                        $addFields: {
                            totalIncome: { $subtract: ['$totalRecharged', '$totalRedeem'] },
                            holding: {
                                $multiply: [{ $divide: [{ $subtract: ['$totalRecharged', '$totalRedeem'] }, '$totalRecharged'] }, 100],
                            },
                        },
                    },
                    {
                        $sort: Object.assign.apply(Object, __spreadArray([{}], sort, false)),
                    },
                ]);
                return [4 /*yield*/, (0, queryAggregator_1.queryAggregator)(models_1.PlayerTransaction, baseQuery, pagination)];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                err_8 = _a.sent();
                throw err_8;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.storePlayerReport = storePlayerReport;
var gameReportNew = function (filer, sort, pagination) { return __awaiter(void 0, void 0, void 0, function () {
    var err_9;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                filer = filer || {};
                sort = sort || [{ createdAt: -1 }];
                return [4 /*yield*/, models_1.GameTransaction.aggregate([
                        {
                            $match: filer,
                        },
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
                                preserveNullAndEmptyArrays: true,
                            },
                        },
                        {
                            $project: {
                                won: 1,
                                spent: 1,
                                game: {
                                    name: 1,
                                    _id: 1,
                                },
                                _id: 1,
                                gameId: 1,
                            },
                        },
                    ], { allowDiskUse: true })];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                err_9 = _a.sent();
                throw err_9;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.gameReportNew = gameReportNew;
var cryptoTransactionReport = function (filter, sort, pagination) { return __awaiter(void 0, void 0, void 0, function () {
    var baseQuery, err_10;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                filter = filter || {};
                sort = sort || [{ createdAt: -1 }];
                baseQuery = models_1.CryptoTransaction.aggregate([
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
                            preserveNullAndEmptyArrays: true,
                        },
                    },
                    {
                        $lookup: {
                            from: 'admins',
                            localField: 'adminId',
                            foreignField: '_id',
                            as: 'admin',
                        },
                    },
                    {
                        $unwind: {
                            path: '$admin',
                            preserveNullAndEmptyArrays: true,
                        },
                    },
                    { $match: filter },
                    {
                        $project: {
                            _id: 1,
                            transactionType: 1,
                            balanceBefore: { $toDouble: '$balanceBefore' },
                            balanceAfter: { $toDouble: '$balanceAfter' },
                            transactionAmount: { $toDouble: '$transactionAmount' },
                            payableToken: 1,
                            transactionStatus: 1,
                            totalOutComeAmount: { $toDouble: '$totalOutComeAmount' },
                            payableAmount: { $toDouble: '$payableAmount' },
                            qrUrl: 1,
                            remark: 1,
                            createdAt: 1,
                            player: {
                                _id: '$player._id',
                                username: '$player.username',
                            },
                            admin: {
                                _id: '$admin._id',
                                username: '$admin.username',
                                accountType: '$admin.accountType',
                            },
                        },
                    },
                    {
                        $addFields: {
                            recharged: {
                                $cond: [{ $eq: ['$transactionType', types_1.TransactionType.recharge] }, { $toDouble: '$transactionAmount' }, 0],
                            },
                            redeemed: {
                                $cond: [{ $eq: ['$transactionType', types_1.TransactionType.redeem] }, { $toDouble: '$transactionAmount' }, 0],
                            },
                            loaded: {
                                $cond: [{ $eq: ['$transactionType', types_1.TransactionType.load] }, { $toDouble: '$transactionAmount' }, 0],
                            },
                            withdrew: {
                                $cond: [{ $eq: ['$transactionType', types_1.TransactionType.withdraw] }, { $toDouble: '$transactionAmount' }, 0],
                            },
                        },
                    },
                    {
                        $sort: Object.assign.apply(Object, __spreadArray([{}], sort, false)),
                    },
                ]);
                return [4 /*yield*/, (0, queryAggregator_1.queryAggregator)(models_1.CryptoTransaction, baseQuery, pagination)];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                err_10 = _a.sent();
                throw err_10;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.cryptoTransactionReport = cryptoTransactionReport;
var adminWalletTransactionReport = function (filter, sort, pagination) { return __awaiter(void 0, void 0, void 0, function () {
    var baseQuery, err_11;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                filter = filter || {};
                sort = sort || [{ createdAt: -1 }];
                baseQuery = models_1.AdminWalletTransaction.aggregate([
                    {
                        $lookup: {
                            from: 'wallet',
                            localField: 'senderId',
                            foreignField: 'userId',
                            as: 'wallet',
                        },
                    },
                    {
                        $unwind: {
                            path: '$wallet',
                            preserveNullAndEmptyArrays: true,
                        },
                    },
                    { $match: filter },
                    {
                        $project: {
                            _id: 1,
                            from: 1,
                            to: 1,
                            senderId: 1,
                            receiverId: 1,
                            transactionType: 1,
                            initialAmount: 1,
                            totalOutComeAmount: 1,
                            status: 1,
                            createdAt: 1,
                            updatedAt: 1,
                            wallet: {
                                _id: '$wallet._id',
                                addressHex: '$wallet.addressHex',
                                addressBase58: '$wallet.addressBase58',
                            },
                        },
                    },
                    {
                        $sort: Object.assign.apply(Object, __spreadArray([{}], sort, false)),
                    },
                ]);
                return [4 /*yield*/, (0, queryAggregator_1.queryAggregator)(models_1.AdminWalletTransaction, baseQuery, pagination)];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                err_11 = _a.sent();
                throw err_11;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.adminWalletTransactionReport = adminWalletTransactionReport;
var playerWalletTransactionReport = function (filter, sort, pagination) { return __awaiter(void 0, void 0, void 0, function () {
    var baseQuery, err_12;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                filter = filter || {};
                sort = sort || [{ createdAt: -1 }];
                baseQuery = models_1.PlayerWalletTransaction.aggregate([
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
                            preserveNullAndEmptyArrays: true,
                        },
                    },
                    { $match: filter },
                    {
                        $project: {
                            _id: 1,
                            initialAmount: { $toDouble: '$initialAmount' },
                            totalOutComeAmount: { $toDouble: '$totalOutComeAmount' },
                            to: 1,
                            from: 1,
                            transactionType: 1,
                            status: 1,
                            transactionHash: 1,
                            createdAt: 1,
                            updatedAt: 1,
                            player: {
                                _id: '$player._id',
                                username: '$player.username',
                            },
                        },
                    },
                    {
                        $sort: Object.assign.apply(Object, __spreadArray([{}], sort, false)),
                    },
                ]);
                return [4 /*yield*/, (0, queryAggregator_1.queryAggregator)(models_1.PlayerWalletTransaction, baseQuery, pagination)];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                err_12 = _a.sent();
                throw err_12;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.playerWalletTransactionReport = playerWalletTransactionReport;

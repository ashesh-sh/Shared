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
exports.listPlayerWalletTxn = exports.getPlayerWalletTxnById = exports.updatePlayerTransaction = exports.getEachPlayerPendingCryptoTransaction = exports.getPlayerPendingTransactions = exports.createPlayerWalletTransaction = void 0;
var types_1 = require("../types");
var models_1 = require("../models");
var queryAggregator_1 = require("../utility/queryAggregator");
var createPlayerWalletTransaction = function (data, session) { return __awaiter(void 0, void 0, void 0, function () {
    var walletTransaction, error_1;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                walletTransaction = models_1.PlayerWalletTransaction.build(data);
                return [4 /*yield*/, walletTransaction.save({ session: session })];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                error_1 = _a.sent();
                throw error_1;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.createPlayerWalletTransaction = createPlayerWalletTransaction;
var getPlayerPendingTransactions = function (transactionType) { return __awaiter(void 0, void 0, void 0, function () {
    return __generator(this, function (_a) {
        return [2 /*return*/, models_1.PlayerWalletTransaction.find({ status: types_1.TransactionStatus.PENDING, transactionType: transactionType })];
    });
}); };
exports.getPlayerPendingTransactions = getPlayerPendingTransactions;
var getEachPlayerPendingCryptoTransaction = function (userId, transactionType) { return __awaiter(void 0, void 0, void 0, function () {
    return __generator(this, function (_a) {
        return [2 /*return*/, models_1.PlayerWalletTransaction.findOne({
                playerId: userId,
                transactionType: transactionType,
                status: types_1.TransactionStatus.PENDING,
            })];
    });
}); };
exports.getEachPlayerPendingCryptoTransaction = getEachPlayerPendingCryptoTransaction;
var updatePlayerTransaction = function (id, data, session) { return __awaiter(void 0, void 0, void 0, function () {
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, models_1.PlayerWalletTransaction.findByIdAndUpdate(id, data, { new: true, session: session }).exec()];
            case 1: return [2 /*return*/, _a.sent()];
        }
    });
}); };
exports.updatePlayerTransaction = updatePlayerTransaction;
var getPlayerWalletTxnById = function (_id) { return __awaiter(void 0, void 0, void 0, function () {
    return __generator(this, function (_a) {
        return [2 /*return*/, models_1.PlayerWalletTransaction.findById(_id)];
    });
}); };
exports.getPlayerWalletTxnById = getPlayerWalletTxnById;
var listPlayerWalletTxn = function (filter, pagination, sort) { return __awaiter(void 0, void 0, void 0, function () {
    var baseQuery;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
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
                    {
                        $match: filter,
                    },
                    {
                        $project: {
                            _id: 1,
                            transactionType: 1,
                            initialAmount: 1,
                            totalOutComeAmount: 1,
                            payableToken: 1,
                            transactionStatus: 1,
                            payableAmount: { $toDouble: '$payableAmount' },
                            remark: 1,
                            createdAt: 1,
                            status: 1,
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
                        $sort: Object.assign.apply(Object, __spreadArray([{}], sort, false)),
                    },
                ]);
                return [4 /*yield*/, (0, queryAggregator_1.queryAggregator)(models_1.PlayerWalletTransaction, baseQuery, pagination)];
            case 1: return [2 /*return*/, _a.sent()];
        }
    });
}); };
exports.listPlayerWalletTxn = listPlayerWalletTxn;

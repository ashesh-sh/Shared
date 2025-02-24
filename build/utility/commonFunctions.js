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
exports.getChangeableWeight = exports.getLatestPlayerRecharge = exports.getWinableAmount = exports.getNumberOfRandomFromList = exports.randomBetweenTwoNumbers = exports.selectRandomFromArray = exports.weightedRandom = void 0;
exports.transposeMatrix = transposeMatrix;
var repository_1 = require("../repository");
var models_1 = require("../models");
var GameTransaction_model_1 = require("../models/GameTransaction.model");
var types_1 = require("../types");
var weightedRandom = function (items, inputWeights) {
    var i;
    var weights = __spreadArray([], inputWeights, true);
    for (i = 0; i < weights.length; i++)
        weights[i] += weights[i - 1] || 0;
    var random = Math.random() * weights[weights.length - 1];
    for (i = 0; i < weights.length; i++)
        if (weights[i] > random)
            break;
    return items[i];
};
exports.weightedRandom = weightedRandom;
var selectRandomFromArray = function (array) {
    var random = Math.floor(Math.random() * array.length);
    return array[random];
};
exports.selectRandomFromArray = selectRandomFromArray;
var randomBetweenTwoNumbers = function (min, max) {
    return Math.floor(Math.random() * (max - min + 1) + min);
};
exports.randomBetweenTwoNumbers = randomBetweenTwoNumbers;
var getNumberOfRandomFromList = function (list, numberOfItems) {
    var result = new Array(numberOfItems);
    var len = list.length;
    var taken = new Array(len);
    if (numberOfItems > len) {
        throw new RangeError('getRandom: more elements taken than available');
    }
    while (numberOfItems--) {
        var x = Math.floor(Math.random() * len);
        result[numberOfItems] = list[x in taken ? taken[x] : x];
        taken[x] = --len in taken ? taken[len] : len;
    }
    return result;
};
exports.getNumberOfRandomFromList = getNumberOfRandomFromList;
function transposeMatrix(matrix) {
    var transposedMatrix = [];
    for (var i = 0; i < matrix[0].length; i++) {
        transposedMatrix[i] = [];
        for (var j = 0; j < matrix.length; j++) {
            transposedMatrix[i][j] = matrix[j][i];
        }
    }
    return transposedMatrix;
}
var getWinableAmount = function (playerId, adminId, balance) { return __awaiter(void 0, void 0, void 0, function () {
    var admins, admin, totalAdminRecharge, totalAdminRedeem, totalWinableAmount, winableAmount, latestTransaction;
    var _a;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0: return [4 /*yield*/, (0, repository_1.findAdminById)(adminId)];
            case 1:
                admins = _b.sent();
                admin = admins[0];
                totalAdminRecharge = admin.totalRecharged || 0;
                totalAdminRedeem = admin.totalRedeemed || 0;
                totalWinableAmount = ((120 - ((_a = admin.settings) === null || _a === void 0 ? void 0 : _a.holding)) * totalAdminRecharge) / 100;
                winableAmount = totalWinableAmount - totalAdminRedeem - balance;
                return [4 /*yield*/, (0, exports.getLatestPlayerRecharge)(playerId)];
            case 2:
                latestTransaction = _b.sent();
                if (!latestTransaction) {
                    return [2 /*return*/, winableAmount];
                }
                if (winableAmount <= balance) {
                    return [2 /*return*/, (latestTransaction === null || latestTransaction === void 0 ? void 0 : latestTransaction.balanceAfter) * 1.5 - balance];
                }
                return [2 /*return*/, winableAmount];
        }
    });
}); };
exports.getWinableAmount = getWinableAmount;
var getLatestPlayerRecharge = function (playerId) { return __awaiter(void 0, void 0, void 0, function () {
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, models_1.PlayerTransaction.findOne({ playerId: playerId }).sort({ createdAt: -1 })];
            case 1: return [2 /*return*/, _a.sent()];
        }
    });
}); };
exports.getLatestPlayerRecharge = getLatestPlayerRecharge;
var getChangeableWeight = function (playerIdObject) { return __awaiter(void 0, void 0, void 0, function () {
    var lastRecharge, player;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, models_1.PlayerTransaction.findOne({
                    playerId: playerIdObject,
                    transactionType: types_1.TransactionType.recharge,
                }).sort({ createdAt: -1 })];
            case 1:
                lastRecharge = _a.sent();
                if (!lastRecharge) {
                    return [2 /*return*/, true];
                }
                return [4 /*yield*/, GameTransaction_model_1.GameTransaction.aggregate([
                        {
                            $match: {
                                playerId: playerIdObject,
                                createdAt: {
                                    $gt: lastRecharge === null || lastRecharge === void 0 ? void 0 : lastRecharge.createdAt,
                                },
                            },
                        },
                        {
                            $group: {
                                _id: '$playerId',
                                totalSpent: { $sum: '$spent' },
                                totalWon: { $sum: '$won' },
                            },
                        },
                        {
                            $addFields: {
                                averageTotal: { $divide: [{ $add: ['$totalSpent', '$totalWon'] }, 2] },
                            },
                        },
                    ])];
            case 2:
                player = _a.sent();
                if (player.length === 0) {
                    return [2 /*return*/, true];
                }
                return [2 /*return*/, player[0].averageTotal <= 8 * (lastRecharge === null || lastRecharge === void 0 ? void 0 : lastRecharge.transactionAmount)];
        }
    });
}); };
exports.getChangeableWeight = getChangeableWeight;

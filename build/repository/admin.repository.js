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
exports.destroyTrustedPartner = exports.findTrustedPartnerById = exports.updateTrustedPartner = exports.listTrustedPartner = exports.createTrustedPartner = exports.getChildByAdminId = exports.findChildByAdminId = exports.updateAnnouncement = exports.destroyAnnouncement = exports.findAnnouncementById = exports.listAnnouncements = exports.createAnnouncement = exports.toggleAdminStatus = exports.findAdminChild = exports.updateAdminLastLogin = exports.updateAdminPassword = exports.updateCryptoBalance = exports.updateAdminBalance = exports.createAdminTransaction = exports.findAdminById = exports.findAdminByUsername = exports.listAdmins = exports.createAdmin = void 0;
var models_1 = require("../models");
var types_1 = require("../types");
var queryAggregator_1 = require("../utility/queryAggregator");
var createAdmin = function (data, session) { return __awaiter(void 0, void 0, void 0, function () {
    var admin, error_1;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                admin = models_1.Admin.build(data);
                return [4 /*yield*/, admin.save({ session: session })];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                error_1 = _a.sent();
                throw error_1;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.createAdmin = createAdmin;
var listAdmins = function (filter, pagination, sort) { return __awaiter(void 0, void 0, void 0, function () {
    var baseQuery, err_1;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                filter = filter || {};
                sort = sort || [{ createdAt: -1 }];
                baseQuery = models_1.Admin.aggregate([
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
                            preserveNullAndEmptyArrays: true,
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
                            settingId: 1,
                            createdBy: 1,
                            createdAt: 1,
                        },
                    },
                    {
                        $sort: Object.assign.apply(Object, __spreadArray([{}], sort, false)),
                    },
                ]);
                return [4 /*yield*/, (0, queryAggregator_1.queryAggregator)(models_1.Admin, baseQuery, pagination)];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                err_1 = _a.sent();
                throw err_1;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.listAdmins = listAdmins;
var findAdminByUsername = function (username) { return __awaiter(void 0, void 0, void 0, function () {
    var err_2;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, models_1.Admin.findOne({ username: username, status: true })];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                err_2 = _a.sent();
                throw err_2;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.findAdminByUsername = findAdminByUsername;
var findAdminById = function (_id) { return __awaiter(void 0, void 0, void 0, function () {
    return __generator(this, function (_a) {
        try {
            return [2 /*return*/, models_1.Admin.aggregate([
                    {
                        $match: {
                            _id: _id,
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
                        $unwind: {
                            path: '$settings',
                            preserveNullAndEmptyArrays: true,
                        },
                    },
                    {
                        $project: {
                            _id: 1,
                            username: 1,
                            status: 1,
                            balance: 1,
                            createdBy: 1,
                            accountType: 1,
                            settingId: 1,
                            totalRecharged: 1,
                            cryptoBalance: 1,
                            totalRedeemed: 1,
                            settings: {
                                _id: 1,
                                holding: 1,
                                minHolding: 1,
                            },
                        },
                    },
                ])];
        }
        catch (err) {
            throw err;
        }
        return [2 /*return*/];
    });
}); };
exports.findAdminById = findAdminById;
var createAdminTransaction = function (data, session) { return __awaiter(void 0, void 0, void 0, function () {
    var trx, error_2;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 3, , 4]);
                return [4 /*yield*/, models_1.Admin.findByIdAndUpdate(data.cashierId, {
                        $inc: {
                            totalRecharged: data.transactionType == types_1.TransactionType.recharge ? data.transactionAmount : 0,
                            totalRedeemed: data.transactionType == types_1.TransactionType.redeem ? data.transactionAmount : 0,
                            balance: data.transactionType == types_1.TransactionType.redeem ? data.transactionAmount : -data.transactionAmount,
                        },
                    }, { session: session })];
            case 1:
                _a.sent();
                trx = models_1.AdminTransaction.build(data);
                return [4 /*yield*/, trx.save({ session: session })];
            case 2: return [2 /*return*/, _a.sent()];
            case 3:
                error_2 = _a.sent();
                throw error_2;
            case 4: return [2 /*return*/];
        }
    });
}); };
exports.createAdminTransaction = createAdminTransaction;
var updateAdminBalance = function (id, balance, session) { return __awaiter(void 0, void 0, void 0, function () {
    var error_3;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, models_1.Admin.findByIdAndUpdate(id, { balance: balance }, { new: true, session: session })];
            case 1: return [2 /*return*/, (_a.sent())];
            case 2:
                error_3 = _a.sent();
                throw error_3;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.updateAdminBalance = updateAdminBalance;
var updateCryptoBalance = function (id, cryptoBalance, session) { return __awaiter(void 0, void 0, void 0, function () {
    var error_4;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, models_1.Admin.findByIdAndUpdate(id, { cryptoBalance: cryptoBalance }, { new: true, session: session })];
            case 1: return [2 /*return*/, (_a.sent())];
            case 2:
                error_4 = _a.sent();
                throw error_4;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.updateCryptoBalance = updateCryptoBalance;
var updateAdminPassword = function (id, password) { return __awaiter(void 0, void 0, void 0, function () {
    var error_5;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, models_1.Admin.findByIdAndUpdate(id, { password: password }, { new: true })];
            case 1: return [2 /*return*/, (_a.sent())];
            case 2:
                error_5 = _a.sent();
                throw error_5;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.updateAdminPassword = updateAdminPassword;
var updateAdminLastLogin = function (id) { return __awaiter(void 0, void 0, void 0, function () {
    var error_6;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, models_1.Admin.findByIdAndUpdate(id, { lastLogin: Date.now() }, { new: true })];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                error_6 = _a.sent();
                throw error_6;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.updateAdminLastLogin = updateAdminLastLogin;
var findAdminChild = function (id, searchText) { return __awaiter(void 0, void 0, void 0, function () {
    var err_3;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, models_1.Admin.aggregate([
                        {
                            $match: { _id: { $in: [id] } },
                        },
                        {
                            $graphLookup: {
                                from: 'admins',
                                startWith: '$_id',
                                connectFromField: '_id',
                                connectToField: 'createdBy',
                                as: 'child',
                            },
                        },
                        {
                            $unwind: '$child',
                        },
                        {
                            $match: __assign({}, (searchText && {
                                $or: [
                                    {
                                        'child.name': { $regex: searchText, $options: 'i' },
                                    },
                                    {
                                        'child.username': { $regex: searchText, $options: 'i' },
                                    },
                                ],
                            })),
                        },
                        {
                            $facet: {
                                matchingAdmin: [
                                    {
                                        $group: {
                                            _id: '$_id',
                                            child: { $addToSet: '$child' },
                                        },
                                    },
                                ],
                                allChildren: [
                                    {
                                        $graphLookup: {
                                            from: 'admins',
                                            startWith: '$child._id',
                                            connectFromField: '_id',
                                            connectToField: 'createdBy',
                                            as: 'allChildren',
                                        },
                                    },
                                    { $unwind: '$allChildren' },
                                    { $sort: { 'allChildren.createdAt': -1 } },
                                    {
                                        $group: {
                                            _id: '$_id',
                                            allChildren: { $addToSet: '$allChildren' },
                                        },
                                    },
                                ],
                                matchingAdminChildren: [
                                    {
                                        $graphLookup: {
                                            from: 'admins',
                                            startWith: '$child._id',
                                            connectFromField: '_id',
                                            connectToField: 'createdBy',
                                            as: 'matchingAdminChildren',
                                        },
                                    },
                                    { $unwind: '$matchingAdminChildren' },
                                    { $sort: { 'matchingAdminChildren.createdAt': -1 } },
                                    {
                                        $group: {
                                            _id: '$_id',
                                            matchingAdminChildren: { $addToSet: '$matchingAdminChildren' },
                                        },
                                    },
                                ],
                            },
                        },
                        {
                            $project: {
                                matchingAdmins: { $arrayElemAt: ['$matchingAdmin', 0] },
                                allChildren: { $arrayElemAt: ['$allChildren', 0] },
                                matchingAdminChildren: { $arrayElemAt: ['$matchingAdminChildren', 0] },
                            },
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
exports.findAdminChild = findAdminChild;
var toggleAdminStatus = function (id, status) { return __awaiter(void 0, void 0, void 0, function () {
    var err_4;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, models_1.Admin.findByIdAndUpdate(id, { status: status }, { new: true })];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                err_4 = _a.sent();
                throw err_4;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.toggleAdminStatus = toggleAdminStatus;
var createAnnouncement = function (data) { return __awaiter(void 0, void 0, void 0, function () {
    var announcement, err_5;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                announcement = models_1.Announcement.build(data);
                return [4 /*yield*/, announcement.save()];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                err_5 = _a.sent();
                throw err_5;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.createAnnouncement = createAnnouncement;
var listAnnouncements = function (filter, sort, pagination) { return __awaiter(void 0, void 0, void 0, function () {
    var baseQuery, err_6;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                filter = filter || {};
                sort = sort || [{ createdAt: -1 }];
                baseQuery = models_1.Announcement.aggregate([
                    { $match: filter },
                    {
                        $sort: Object.assign.apply(Object, __spreadArray([{}], sort, false)),
                    },
                ]);
                return [4 /*yield*/, (0, queryAggregator_1.queryAggregator)(models_1.Announcement, baseQuery, pagination)];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                err_6 = _a.sent();
                throw err_6;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.listAnnouncements = listAnnouncements;
var findAnnouncementById = function (id) { return __awaiter(void 0, void 0, void 0, function () {
    var err_7;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, models_1.Announcement.findById(id)];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                err_7 = _a.sent();
                throw err_7;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.findAnnouncementById = findAnnouncementById;
var destroyAnnouncement = function (id) { return __awaiter(void 0, void 0, void 0, function () {
    var err_8;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, models_1.Announcement.findByIdAndUpdate(id, { isDeleted: true })];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                err_8 = _a.sent();
                throw err_8;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.destroyAnnouncement = destroyAnnouncement;
var updateAnnouncement = function (id, data) { return __awaiter(void 0, void 0, void 0, function () {
    var err_9;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, models_1.Announcement.findByIdAndUpdate(id, data, { new: true })];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                err_9 = _a.sent();
                throw err_9;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.updateAnnouncement = updateAnnouncement;
var findChildByAdminId = function (id, searchText, pagination) { return __awaiter(void 0, void 0, void 0, function () {
    var err_10;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, models_1.Admin.aggregate([
                        {
                            $match: { _id: { $in: [id] } },
                        },
                        {
                            $graphLookup: {
                                from: 'admins',
                                startWith: '$_id',
                                connectFromField: '_id',
                                connectToField: 'createdBy',
                                as: 'child',
                            },
                        },
                        {
                            $unwind: '$child',
                        },
                        {
                            $match: __assign({}, (searchText && {
                                $or: [
                                    {
                                        'child.name': { $regex: searchText, $options: 'i' },
                                    },
                                    {
                                        'child.username': { $regex: searchText, $options: 'i' },
                                    },
                                ],
                            })),
                        },
                        {
                            $group: {
                                _id: '$_id',
                                child: { $addToSet: '$child' },
                            },
                        },
                        {
                            $facet: {
                                rows: [
                                    { $unwind: '$child' },
                                    { $skip: (pagination === null || pagination === void 0 ? void 0 : pagination.offset) || 0 },
                                    { $limit: (pagination === null || pagination === void 0 ? void 0 : pagination.limit) || 20 },
                                    {
                                        $group: {
                                            _id: '$_id',
                                            child: { $push: '$child' },
                                        },
                                    },
                                ],
                                count: [{ $unwind: '$child' }, { $count: 'count' }],
                            },
                        },
                        // {
                        //   $project: {
                        //     _id: '$_id',
                        //     child: {
                        //       $map: {
                        //         input: '$child',
                        //         as: 'ch',
                        //         in: {
                        //           _id: '$$ch._id',
                        //           username: '$$ch.username',
                        //           balance: '$$ch.balance',
                        //           accountType: '$$ch.accountType',
                        //           createdBy: '$$ch.createdBy',
                        //           lastLogin: '$$ch.lastLogin',
                        //           createdAt: '$$ch.createdAt',
                        //           __v: '$$ch.__v',
                        //         },
                        //       },
                        //     },
                        //   },
                        // },
                    ])];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                err_10 = _a.sent();
                throw err_10;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.findChildByAdminId = findChildByAdminId;
var getChildByAdminId = function (filter) { return __awaiter(void 0, void 0, void 0, function () {
    var err_11;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                filter = filter || {};
                return [4 /*yield*/, models_1.Admin.aggregate([
                        {
                            $match: filter,
                        },
                        {
                            $graphLookup: {
                                from: 'admins',
                                startWith: '$_id',
                                connectFromField: '_id',
                                connectToField: 'createdBy',
                                as: 'child',
                                maxDepth: 7,
                                depthField: 'level',
                            },
                        },
                        {
                            $project: {
                                _id: 1,
                                name: 1, // Include the fields of the root document as needed
                                child: {
                                    $map: {
                                        input: '$child',
                                        as: 'c',
                                        in: {
                                            _id: '$$c._id',
                                            username: '$$c.username',
                                            accountType: '$$c.accountType',
                                            createdBy: '$$c.createdBy',
                                            level: '$$c.level',
                                        },
                                    },
                                },
                            },
                        },
                    ])];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                err_11 = _a.sent();
                throw err_11;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.getChildByAdminId = getChildByAdminId;
var createTrustedPartner = function (data) { return __awaiter(void 0, void 0, void 0, function () {
    var partner, err_12;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                partner = models_1.TrustedPartner.build(data);
                return [4 /*yield*/, partner.save()];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                err_12 = _a.sent();
                throw err_12;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.createTrustedPartner = createTrustedPartner;
var listTrustedPartner = function (filter, sort, pagination) { return __awaiter(void 0, void 0, void 0, function () {
    var baseQuery, err_13;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                filter = filter || { isDeleted: false, isActive: true };
                sort = sort || [{ createdAt: -1 }];
                baseQuery = models_1.TrustedPartner.aggregate([
                    { $match: filter },
                    {
                        $sort: Object.assign.apply(Object, __spreadArray([{}], sort, false)),
                    },
                ]);
                return [4 /*yield*/, (0, queryAggregator_1.queryAggregator)(models_1.TrustedPartner, baseQuery, pagination)];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                err_13 = _a.sent();
                throw err_13;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.listTrustedPartner = listTrustedPartner;
var updateTrustedPartner = function (id, data) { return __awaiter(void 0, void 0, void 0, function () {
    var err_14;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, models_1.TrustedPartner.findByIdAndUpdate(id, data, { new: true })];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                err_14 = _a.sent();
                throw err_14;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.updateTrustedPartner = updateTrustedPartner;
var findTrustedPartnerById = function (id) { return __awaiter(void 0, void 0, void 0, function () {
    var err_15;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, models_1.TrustedPartner.findById(id)];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                err_15 = _a.sent();
                throw err_15;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.findTrustedPartnerById = findTrustedPartnerById;
var destroyTrustedPartner = function (id) { return __awaiter(void 0, void 0, void 0, function () {
    var err_16;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                _a.trys.push([0, 2, , 3]);
                return [4 /*yield*/, models_1.TrustedPartner.findByIdAndUpdate(id, { isDeleted: true, isActive: false }, { new: true })];
            case 1: return [2 /*return*/, _a.sent()];
            case 2:
                err_16 = _a.sent();
                throw err_16;
            case 3: return [2 /*return*/];
        }
    });
}); };
exports.destroyTrustedPartner = destroyTrustedPartner;

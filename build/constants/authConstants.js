"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UP_TO_ADMIN = exports.UP_TO_MASTER = exports.UP_TO_DIST = exports.UP_TO_SUBD = exports.UP_TO_STORE = exports.UP_TO_PLAYER = exports.HASH_SALT = exports.TOKEN_EXPIRY_TIME = void 0;
var types_1 = require("../types");
exports.TOKEN_EXPIRY_TIME = { accessToken: '24h', refreshToken: '10Days' };
exports.HASH_SALT = 10;
exports.UP_TO_PLAYER = Object.keys(types_1.AccountType);
exports.UP_TO_STORE = [
    types_1.AccountType.PRIMARY_ADMIN,
    types_1.AccountType.ADMIN,
    types_1.AccountType.MASTER,
    types_1.AccountType.DISTRIBUTOR,
    types_1.AccountType.SUB_DISTRIBUTOR,
    types_1.AccountType.STORE,
];
exports.UP_TO_SUBD = [
    types_1.AccountType.PRIMARY_ADMIN,
    types_1.AccountType.ADMIN,
    types_1.AccountType.MASTER,
    types_1.AccountType.DISTRIBUTOR,
    types_1.AccountType.SUB_DISTRIBUTOR,
];
exports.UP_TO_DIST = [
    types_1.AccountType.PRIMARY_ADMIN,
    types_1.AccountType.ADMIN,
    types_1.AccountType.MASTER,
    types_1.AccountType.DISTRIBUTOR,
];
exports.UP_TO_MASTER = [
    types_1.AccountType.PRIMARY_ADMIN,
    types_1.AccountType.ADMIN,
    types_1.AccountType.MASTER,
];
exports.UP_TO_ADMIN = [
    types_1.AccountType.PRIMARY_ADMIN,
    types_1.AccountType.ADMIN,
];

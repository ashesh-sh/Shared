"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WalletUserType = exports.WalletTransactionStatus = void 0;
var WalletTransactionStatus;
(function (WalletTransactionStatus) {
    WalletTransactionStatus["PENDING"] = "PENDING";
    WalletTransactionStatus["COMPLETED"] = "COMPLETED";
    WalletTransactionStatus["FAILED"] = "FAILED";
})(WalletTransactionStatus || (exports.WalletTransactionStatus = WalletTransactionStatus = {}));
var WalletUserType;
(function (WalletUserType) {
    WalletUserType["PLAYER"] = "PLAYER";
    WalletUserType["ADMIN"] = "ADMIN";
})(WalletUserType || (exports.WalletUserType = WalletUserType = {}));

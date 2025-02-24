"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TransactionType = exports.AccountType = void 0;
var AccountType;
(function (AccountType) {
    AccountType["PRIMARY_ADMIN"] = "PRIMARY_ADMIN";
    AccountType["ADMIN"] = "ADMIN";
    AccountType["MASTER"] = "MASTER";
    AccountType["DISTRIBUTOR"] = "DISTRIBUTOR";
    AccountType["SUB_DISTRIBUTOR"] = "SUB_DISTRIBUTOR";
    AccountType["STORE"] = "STORE";
    AccountType["CASHIER"] = "CASHIER";
    AccountType["PLAYER"] = "PLAYER";
    AccountType["AGENT"] = "AGENT";
})(AccountType || (exports.AccountType = AccountType = {}));
var TransactionType;
(function (TransactionType) {
    TransactionType["recharge"] = "recharge";
    TransactionType["redeem"] = "redeem";
    TransactionType["load"] = "load";
    TransactionType["withdraw"] = "withdraw";
})(TransactionType || (exports.TransactionType = TransactionType = {}));

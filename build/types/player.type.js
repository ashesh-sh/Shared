"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CryptoTarget = exports.PlayerXpStatus = exports.PlayerXpSources = exports.TransactionStatus = exports.PlayerRegSource = void 0;
var PlayerRegSource;
(function (PlayerRegSource) {
    PlayerRegSource["direct"] = "direct";
    PlayerRegSource["affiliate"] = "affiliate";
    PlayerRegSource["guest"] = "guest";
})(PlayerRegSource || (exports.PlayerRegSource = PlayerRegSource = {}));
var TransactionStatus;
(function (TransactionStatus) {
    TransactionStatus["PENDING"] = "pending";
    TransactionStatus["COMPLETED"] = "completed";
    TransactionStatus["FAILED"] = "failed";
    TransactionStatus["COLLECTED"] = "collected";
})(TransactionStatus || (exports.TransactionStatus = TransactionStatus = {}));
var PlayerXpSources;
(function (PlayerXpSources) {
    PlayerXpSources["Hourly"] = "Hourly";
    PlayerXpSources["Weekly"] = "Weekly";
    PlayerXpSources["Wager"] = "Wager";
    PlayerXpSources["Social"] = "Social";
    PlayerXpSources["Redeemed"] = "Redeemed";
})(PlayerXpSources || (exports.PlayerXpSources = PlayerXpSources = {}));
var PlayerXpStatus;
(function (PlayerXpStatus) {
    PlayerXpStatus["active"] = "active";
    PlayerXpStatus["used"] = "used";
    PlayerXpStatus["expired"] = "expired";
})(PlayerXpStatus || (exports.PlayerXpStatus = PlayerXpStatus = {}));
var CryptoTarget;
(function (CryptoTarget) {
    CryptoTarget["player"] = "player";
    CryptoTarget["admin"] = "admin";
})(CryptoTarget || (exports.CryptoTarget = CryptoTarget = {}));

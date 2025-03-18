"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PlayerXpStatus = exports.PlayerXpSources = exports.TransactionStatus = exports.PlayerRegSource = void 0;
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
})(TransactionStatus || (exports.TransactionStatus = TransactionStatus = {}));
var PlayerXpSources;
(function (PlayerXpSources) {
    PlayerXpSources["Hourly"] = "Hourly";
    PlayerXpSources["Weekly"] = "Weekly";
    PlayerXpSources["Wager"] = "Wager";
    PlayerXpSources["Social"] = "Social";
})(PlayerXpSources || (exports.PlayerXpSources = PlayerXpSources = {}));
var PlayerXpStatus;
(function (PlayerXpStatus) {
    PlayerXpStatus["active"] = "active";
    PlayerXpStatus["used"] = "used";
    PlayerXpStatus["expired"] = "expired";
})(PlayerXpStatus || (exports.PlayerXpStatus = PlayerXpStatus = {}));

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TransactionStatus = exports.PlayerRegSource = void 0;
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

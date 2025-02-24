"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateCurrentTimestamp = exports.generateTimestamp = exports.isOlderThanThreshold = exports.formatDateToYYYYMMDDWithTime = void 0;
var moment_1 = __importDefault(require("moment"));
var formatDateToYYYYMMDDWithTime = function (inputDate) {
    var parsedDate = new Date(inputDate);
    var year = parsedDate.getFullYear();
    var month = String(parsedDate.getMonth() + 1).padStart(2, '0'); // Adding 1 because months are zero-based
    var day = String(parsedDate.getDate()).padStart(2, '0');
    var hours = String(parsedDate.getHours()).padStart(2, '0');
    var minutes = String(parsedDate.getMinutes()).padStart(2, '0');
    var seconds = String(parsedDate.getSeconds()).padStart(2, '0');
    return "".concat(year, "-").concat(month, "-").concat(day, " ").concat(hours, ":").concat(minutes, ":").concat(seconds);
};
exports.formatDateToYYYYMMDDWithTime = formatDateToYYYYMMDDWithTime;
var isOlderThanThreshold = function (inputDate, thresholdMinutes) {
    var now = (0, moment_1.default)();
    var inputMoment = (0, moment_1.default)(inputDate);
    var diffInMinutes = now.diff(inputMoment, 'minutes');
    return thresholdMinutes >= diffInMinutes;
};
exports.isOlderThanThreshold = isOlderThanThreshold;
var generateTimestamp = function (minute) {
    var now = new Date();
    var tenMinutesLater = new Date(now.getTime() + minute * 60 * 1000);
    return tenMinutesLater.getTime();
};
exports.generateTimestamp = generateTimestamp;
var generateCurrentTimestamp = function () { return new Date().getTime(); };
exports.generateCurrentTimestamp = generateCurrentTimestamp;

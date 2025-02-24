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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var httpCodes_1 = __importDefault(require("../constants/httpCodes"));
exports.default = (function (response, statusCode) { return ({
    status: 'success',
    statusCode: statusCode || httpCodes_1.default.OK,
    data: typeof response === 'object' ? response : __assign({}, response),
}); });

"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotAuthenticatedError = void 0;
var CustomError_1 = require("./CustomError");
var index_1 = require("../index");
var NotAuthenticatedError = /** @class */ (function (_super) {
    __extends(NotAuthenticatedError, _super);
    function NotAuthenticatedError() {
        var _this = _super.call(this, 'Not Authorized') || this;
        _this.statusCode = index_1.httpCodes.UNAUTHORIZED;
        Object.setPrototypeOf(_this, NotAuthenticatedError.prototype);
        return _this;
    }
    NotAuthenticatedError.prototype.serializeErrors = function () {
        return [{ message: 'Not authorized' }];
    };
    return NotAuthenticatedError;
}(CustomError_1.CustomError));
exports.NotAuthenticatedError = NotAuthenticatedError;

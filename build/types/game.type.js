"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SpinType = exports.Language = exports.GamePlatform = exports.DevelopmentStatus = void 0;
var DevelopmentStatus;
(function (DevelopmentStatus) {
    DevelopmentStatus["development"] = "development";
    DevelopmentStatus["beta"] = "beta";
    DevelopmentStatus["released"] = "released";
})(DevelopmentStatus || (exports.DevelopmentStatus = DevelopmentStatus = {}));
"";
var GamePlatform;
(function (GamePlatform) {
    GamePlatform["ios"] = "ios";
    GamePlatform["android"] = "android";
    GamePlatform["webGl"] = "webGl";
    GamePlatform["linux"] = "linux";
    GamePlatform["windows"] = "windows";
})(GamePlatform || (exports.GamePlatform = GamePlatform = {}));
var Language;
(function (Language) {
    Language["english"] = "english";
    Language["spanish"] = "spanish";
    Language["french"] = "french";
    Language["german"] = "german";
})(Language || (exports.Language = Language = {}));
var SpinType;
(function (SpinType) {
    SpinType["daily"] = "daily";
    SpinType["weekly"] = "weekly";
    SpinType["hourly"] = "hourly";
})(SpinType || (exports.SpinType = SpinType = {}));

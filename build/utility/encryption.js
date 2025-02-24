"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.decode = exports.jwtSign = exports.compare = exports.hash = void 0;
var jsonwebtoken_1 = require("jsonwebtoken");
var bcryptjs_1 = __importDefault(require("bcryptjs"));
var authConstants_1 = require("../constants/authConstants");
/**
 *
 * @param password plain password
 * @return hashed password
 */
var hash = function (password) { return bcryptjs_1.default.hashSync(password, authConstants_1.HASH_SALT); };
exports.hash = hash;
/**
 *
 * @param password plain password
 * @param hashedPassword hashed password
 * @return true/false
 */
var compare = function (password, hashedPassword) { return bcryptjs_1.default.compareSync(password, hashedPassword); };
exports.compare = compare;
/**
 *
 * @param user user details
 * @param secret string
 * @param refresh boolean
 * @return Jwt Token
 */
var jwtSign = function (user, refresh, secret) {
    if (refresh === void 0) { refresh = false; }
    var expiryTime = refresh ? '10Days' : '24h';
    var options = { expiresIn: expiryTime };
    if (refresh) {
        return (0, jsonwebtoken_1.sign)({
            _id: user._id,
            id: user._id,
            username: user.username,
            accountType: user.accountType,
            settingId: user.settingId,
            refresh: true,
        }, secret, options);
    }
    return (0, jsonwebtoken_1.sign)({
        _id: user._id,
        id: user._id,
        username: user.username,
        accountType: user.accountType,
        settingId: user.settingId,
        refresh: false,
    }, secret, options);
};
exports.jwtSign = jwtSign;
var decode = function (token) { return (0, jsonwebtoken_1.verify)(token, process.env.JWT_KEY); };
exports.decode = decode;

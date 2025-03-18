"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getConfig = exports.envSchema = exports.baseEnvSchema = void 0;
exports.validateEnv = validateEnv;
var zod_1 = require("zod");
var systemConstants_1 = require("../constants/systemConstants");
exports.baseEnvSchema = (0, zod_1.object)({
    DATABASE_URL: zod_1.z.string().url('Invalid database URL'),
    JWT_KEY: zod_1.z.string().min(10, 'JWT_SECRET must be at least 10 characters long'),
    NODE_ENV: zod_1.z.enum(['development', 'production', 'test']).default('development'),
});
exports.envSchema = exports.baseEnvSchema.extend({
    SMTP_MAIL: zod_1.z.string().email('Invalid SMTP email').optional(),
    SMTP_PASSWORD: zod_1.z.string().optional(),
    GOOGLE_CLIENT_ID: zod_1.z.string().optional(),
    GOOGLE_CLIENT_SECRET: zod_1.z.string().optional(),
    AWS_REGION: zod_1.z.string().optional(),
    AWS_ACCESS_KEY_ID: zod_1.z.string().optional(),
    AWS_ACCESS_SECRET: zod_1.z.string().optional(),
    AWS_CHAT_BUCKET: zod_1.z.string().optional(),
    AWS_ASSETS_BUCKET: zod_1.z.string().optional(),
    GAME_VENDOR: zod_1.z.enum(Object.values(systemConstants_1.GameVendors)).optional(),
});
function validateEnv(schema) {
    var parsedEnv = schema.safeParse(process.env);
    if (!parsedEnv.success) {
        console.error('❌ Invalid environment variables:', parsedEnv.error.format());
        process.exit(1);
    }
    return parsedEnv.data;
}
var getConfig = function () {
    var env = validateEnv(exports.envSchema);
    return {
        nodeEnv: env.NODE_ENV,
        dbUrl: env.DATABASE_URL,
        jwtKey: env.JWT_KEY,
        gameVendor: env.GAME_VENDOR,
        smtp: {
            email: env.SMTP_MAIL,
            password: env.SMTP_PASSWORD,
        },
        google: {
            clientId: env.GOOGLE_CLIENT_ID,
            clientSecret: env.GOOGLE_CLIENT_SECRET,
        },
        aws: {
            region: env.AWS_REGION,
            accessKeyId: env.AWS_ACCESS_KEY_ID,
            secretAccessKey: env.AWS_ACCESS_SECRET,
            chatsBucket: env.AWS_CHAT_BUCKET,
            assetsBucket: env.AWS_ASSETS_BUCKET,
        },
    };
};
exports.getConfig = getConfig;

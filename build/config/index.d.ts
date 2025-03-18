import { z } from 'zod';
export declare const baseEnvSchema: z.ZodObject<{
    DATABASE_URL: z.ZodString;
    JWT_KEY: z.ZodString;
    NODE_ENV: z.ZodDefault<z.ZodEnum<["development", "production", "test"]>>;
}, "strip", z.ZodTypeAny, {
    JWT_KEY: string;
    DATABASE_URL: string;
    NODE_ENV: "development" | "test" | "production";
}, {
    JWT_KEY: string;
    DATABASE_URL: string;
    NODE_ENV?: "development" | "test" | "production" | undefined;
}>;
export declare const envSchema: z.ZodObject<z.objectUtil.extendShape<{
    DATABASE_URL: z.ZodString;
    JWT_KEY: z.ZodString;
    NODE_ENV: z.ZodDefault<z.ZodEnum<["development", "production", "test"]>>;
}, {
    SMTP_MAIL: z.ZodOptional<z.ZodString>;
    SMTP_PASSWORD: z.ZodOptional<z.ZodString>;
    GOOGLE_CLIENT_ID: z.ZodOptional<z.ZodString>;
    GOOGLE_CLIENT_SECRET: z.ZodOptional<z.ZodString>;
    AWS_REGION: z.ZodOptional<z.ZodString>;
    AWS_ACCESS_KEY_ID: z.ZodOptional<z.ZodString>;
    AWS_ACCESS_SECRET: z.ZodOptional<z.ZodString>;
    AWS_CHAT_BUCKET: z.ZodOptional<z.ZodString>;
    AWS_ASSETS_BUCKET: z.ZodOptional<z.ZodString>;
    GAME_VENDOR: z.ZodOptional<z.ZodEnum<[string, ...string[]]>>;
}>, "strip", z.ZodTypeAny, {
    JWT_KEY: string;
    DATABASE_URL: string;
    NODE_ENV: "development" | "test" | "production";
    SMTP_MAIL?: string | undefined;
    SMTP_PASSWORD?: string | undefined;
    GOOGLE_CLIENT_ID?: string | undefined;
    GOOGLE_CLIENT_SECRET?: string | undefined;
    AWS_REGION?: string | undefined;
    AWS_ACCESS_KEY_ID?: string | undefined;
    AWS_ACCESS_SECRET?: string | undefined;
    AWS_CHAT_BUCKET?: string | undefined;
    AWS_ASSETS_BUCKET?: string | undefined;
    GAME_VENDOR?: string | undefined;
}, {
    JWT_KEY: string;
    DATABASE_URL: string;
    NODE_ENV?: "development" | "test" | "production" | undefined;
    SMTP_MAIL?: string | undefined;
    SMTP_PASSWORD?: string | undefined;
    GOOGLE_CLIENT_ID?: string | undefined;
    GOOGLE_CLIENT_SECRET?: string | undefined;
    AWS_REGION?: string | undefined;
    AWS_ACCESS_KEY_ID?: string | undefined;
    AWS_ACCESS_SECRET?: string | undefined;
    AWS_CHAT_BUCKET?: string | undefined;
    AWS_ASSETS_BUCKET?: string | undefined;
    GAME_VENDOR?: string | undefined;
}>;
export declare function validateEnv<T extends z.ZodTypeAny>(schema: T): any;
export declare const getConfig: () => {
    nodeEnv: any;
    dbUrl: any;
    jwtKey: any;
    gameVendor: any;
    smtp: {
        email: any;
        password: any;
    };
    google: {
        clientId: any;
        clientSecret: any;
    };
    aws: {
        region: any;
        accessKeyId: any;
        secretAccessKey: any;
        chatsBucket: any;
        assetsBucket: any;
    };
};

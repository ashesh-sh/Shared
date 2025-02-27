import { object, z } from 'zod';
import { GameVendors } from '../constants/systemConstants';

export const baseEnvSchema = object({
  DATABASE_URL: z.string().url('Invalid database URL'),
  JWT_KEY: z.string().min(10, 'JWT_SECRET must be at least 10 characters long'),
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
});

export const envSchema = baseEnvSchema.extend({
  SMTP_MAIL: z.string().email('Invalid SMTP email').optional(),
  SMTP_PASSWORD: z.string().optional(),
  GOOGLE_CLIENT_ID: z.string().optional(),
  GOOGLE_CLIENT_SECRET: z.string().optional(),
  AWS_REGION: z.string().optional(),
  AWS_ACCESS_KEY_ID: z.string().optional(),
  AWS_ACCESS_SECRET: z.string().optional(),
  AWS_CHAT_BUCKET: z.string().optional(),
  AWS_ASSETS_BUCKET: z.string().optional(),
  GAME_VENDOR: z.enum(Object.values(GameVendors) as [string, ...string[]]).optional(),
});

export function validateEnv<T extends z.ZodTypeAny>(schema: T) {
  const parsedEnv = schema.safeParse(process.env);
  if (!parsedEnv.success) {
    console.error('❌ Invalid environment variables:', parsedEnv.error.format());
    process.exit(1);
  }
  return parsedEnv.data;
}

export const getConfig = () => {
  const env = validateEnv(envSchema);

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

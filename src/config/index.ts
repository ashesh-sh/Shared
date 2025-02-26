import { object, z } from 'zod';

export const baseEnvSchema = object({
  DATABASE_URL: z.string().url('Invalid database URL'),
  JWT_KEY: z.string().min(10, 'JWT_SECRET must be at least 10 characters long'),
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
});

export function validateEnv<T extends z.ZodTypeAny>(schema: T) {
  const parsedEnv = schema.safeParse(process.env);
  if (!parsedEnv.success) {
    console.error('❌ Invalid environment variables:', parsedEnv.error.format());
    process.exit(1);
  }
  return parsedEnv.data;
}

// Validate and get the environment variables
const env = validateEnv(envSchema);

// Create the config object using the validated env variables
export const config = {
  dbUrl: env.DATABASE_URL,
  jwtKey: env.JWT_KEY,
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

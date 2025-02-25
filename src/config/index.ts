import { z, object } from 'zod';

export const baseEnvSchema = object({
  NODE_ENV: z.enum(['development', 'production', 'test']),
  PORT: z.string().regex(/^\d+$/, 'PORT must be a number'),
  DATABASE_URL: z.string().url('Invalid database URL'),
  JWT_SECRET: z.string().min(10, 'JWT_SECRET must be at least 10 characters long'),
});

export function validateEnv<T extends z.ZodTypeAny>(schema: T) {
  const parsedEnv = schema.safeParse(process.env);
  if (!parsedEnv.success) {
    console.error('❌ Invalid environment variables:', parsedEnv.error.format());
    process.exit(1);
  }
  return parsedEnv.data;
}

const DEFAULT_CONFIG = {
  appPort: process.env.APP_PORT,
  dbClient: process.env.DB_CLIENT,
  port: process.env.DB_PORT,
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  dbCA: process.env.DB_CA,
  webz: {
    baseUrl: process.env.WEBZ_BASEURL,
    token: process.env.WEBZ_TOKEN,
    enablePostJob: process.env.ENABLE_POST_JOB || 'false',
  },
};

// validateEnv();
const config = DEFAULT_CONFIG;

export default config;

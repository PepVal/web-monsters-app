import { registerAs } from '@nestjs/config';

export default registerAs('config', () => {
  return {
    apiKey: process.env.API_KEY,
    serverDomain: process.env.SERVER_DOMAIN,
    postgres: {
      name: process.env.POSTGRES_DB_NAME,
      user: process.env.POSTGRES_USER,
      password: process.env.POSTGRES_PASSWORD,
      host: process.env.POSTGRES_HOST,
      port: Number(process.env.POSTGRES_PORT || '5780'),
      // ssl: process.env.POSTGRES_SSL == 'true',
      ssl: false,
    },
    mailer: {
      resendApiKey: process.env.RESEND_API_KEY,
      emailFrom: process.env.EMAIL_FROM,
    },
    auth: {
      clerkWebhookSigningSecret: process.env.CLERK_WEBHOOK_SIGNING_SECRET || '',
      clerkPublishableKey: process.env.CLERK_PUBLISHABLE_KEY,
      clerkSecretKey: process.env.CLERK_SECRET_KEY,
    },
    rateLimit: {
      rateLimitMax: Number(process.env.RATE_LIMIT_MAX) || 60,
      rateLimitWindowMs: Number(process.env.RATE_LIMIT_WINDOW_MS) || 60000,
    },
    redis: {
      host: process.env.REDIS_HOST,
      port: Number(process.env.REDIS_PORT || '6379'),
      password: process.env.REDIS_PASSWORD,
      username: process.env.REDIS_USERNAME,
    },
  };
});

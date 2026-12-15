import { MiddlewareConsumer, Module } from '@nestjs/common';
import { ConfigModule, ConfigType } from '@nestjs/config';
import { ThrottlerModule } from '@nestjs/throttler';
import { z } from 'zod';

import config from './config.js';

import { AchievementsModule } from './achievements/achievements.module.js';
import { ActivitiesModule } from './activities/activities.module.js';
import { AuthModule } from './auth/auth.module.js';
import { BattlesModule } from './battles/battles.module.js';
import { CommonModule } from './common/common.module.js';
import LogsMiddleware from './common/middlewares/logs.middleware.js';
import { DatabaseModule } from './database/database.module.js';
import { GameConfigModule } from './game-config/game-config.module.js';
import { PetsModule } from './pets/pets.module.js';
import { ProgressionModule } from './progression/progression.module.js';
import { QuestsModule } from './quests/quests.module.js';
import { StorageModule } from './storage/storage.module.js';
import { UsersModule } from './users/users.module.js';

@Module({
  imports: [
    ThrottlerModule.forRootAsync({
      inject: [config.KEY],
      useFactory: (configService: ConfigType<typeof config>) => {
        const { rateLimitMax, rateLimitWindowMs } = configService.rateLimit;
        return {
          throttlers: [{ ttl: rateLimitWindowMs, limit: rateLimitMax }],
        };
      },
    }),
    AuthModule,
    UsersModule,
    PetsModule,
    DatabaseModule,
    ActivitiesModule,
    QuestsModule,
    CommonModule,
    StorageModule,
    ProgressionModule,
    AchievementsModule,
    BattlesModule,
    GameConfigModule,
    // Config environments
    ConfigModule.forRoot({
      envFilePath: '.env',
      load: [config],
      isGlobal: true,
      validationSchema: z.object({
        API_KEY: z.string().nonempty(),
        // Database variables
        POSTGRES_DB_NAME: z.string().nonempty(),
        POSTGRES_PORT: z.coerce.number().nonoptional(),
        POSTGRES_USER: z.string().nonempty(),
        POSTGRES_PASSWORD: z.string().nonempty(),
        POSTGRES_HOST: z.string().nonempty(),
        POSTGRES_SSL: z.coerce.boolean().default(false),
        // Resend Email variables
        RESEND_API_KEY: z.string().nonempty(),
        EMAIL_FROM: z.string().nonempty(),
        // Clerk Authentication variables
        CLERK_WEBHOOK_SIGNING_SECRET: z.string().nonempty(),
        CLERK_PUBLISHABLE_KEY: z.string().nonempty(),
        CLERK_SECRET_KEY: z.string().nonempty(),
        // Encrypted variables
        ENCRYPTED_KEY: z.string().nonempty(),
        // Redis variables
        REDIS_HOST: z.string().nonempty(),
        REDIS_PORT: z.coerce.number().nonoptional(),
        REDIS_PASSWORD: z.string().nonempty(),
        REDIS_USERNAME: z.string().nonempty(),
      }),
    }),
  ],
  controllers: [],
  providers: [],
})
export class AppModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LogsMiddleware).forRoutes('*');
  }
}

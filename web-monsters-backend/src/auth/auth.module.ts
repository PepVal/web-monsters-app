import { Global, Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { TypeOrmModule } from '@nestjs/typeorm';

import { UsersModule } from 'src/users/users.module.js';
import { Role } from './entities/Role.entity.js';
import { UserRole } from './entities/UserRole.entity.js';
import { ClerkAuthGuard } from './guards/clerk-auth.guard.js';
import { ClerkClient } from './providers/clerk-client.js';

@Global()
@Module({
  imports: [TypeOrmModule.forFeature([Role, UserRole]), UsersModule],
  controllers: [],
  providers: [ClerkClient, { provide: APP_GUARD, useClass: ClerkAuthGuard }],
  exports: [ClerkClient],
})
export class AuthModule {}

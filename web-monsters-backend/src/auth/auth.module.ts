import { forwardRef, Global, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { UsersModule } from 'src/users/users.module.js';
import { Role } from './entities/Role.entity.js';
import { UserRole } from './entities/UserRole.entity.js';
import { ClerkClient } from './providers/clerk-client.js';
import { APP_GUARD } from '@nestjs/core';
import { ClerkAuthGuard } from './guards/clerk-auth.guard.js';

@Global()
@Module({
  imports: [TypeOrmModule.forFeature([Role, UserRole]), UsersModule],
  controllers: [],
  providers: [ClerkClient, { provide: APP_GUARD, useClass: ClerkAuthGuard }],
  exports: [ClerkClient],
})
export class AuthModule {}

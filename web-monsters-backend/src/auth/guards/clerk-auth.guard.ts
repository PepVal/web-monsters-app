import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { type Request } from 'express';
import { Reflector } from '@nestjs/core';

import { ClerkClient } from '../providers/clerk-client.js';
import { NOT_AUTH_KEY } from '../decorators/not-auth-required.decorator.js';
import { UsersService } from '../../users/services/users.service.js';
import { ALLOW_MISSING_LOCAL_USER_KEY } from '../decorators/allow-missing-local-user.decorator.js';

@Injectable()
export class ClerkAuthGuard implements CanActivate {
  constructor(
    private readonly clerkClient: ClerkClient,
    private readonly usersService: UsersService,
    private readonly reflector: Reflector,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const haveNotAuth: boolean = this.reflector.get(
      NOT_AUTH_KEY,
      context.getHandler(),
    );
    const allowMissingLocalUser: boolean = this.reflector.get(
      ALLOW_MISSING_LOCAL_USER_KEY,
      context.getHandler(),
    );
    if (haveNotAuth) return true;

    const request = context.switchToHttp().getRequest<Request>();
    // check for session cookies in request
    const sessionToken = request.cookies.__session as string | undefined;

    // check for bearer token
    const authHeader = request.headers.authorization;
    const bearerToken = authHeader?.startsWith('Bearer ')
      ? authHeader.substring(7)
      : null;

    if (!sessionToken && !bearerToken) {
      throw new UnauthorizedException('No authentication token provided');
    }

    try {
      // try to verify the token (either session or bearer)
      const tokenToVerify = bearerToken || sessionToken;
      const tokenPayload = await this.clerkClient.verifyToken(tokenToVerify);
      if (!tokenPayload) throw new UnauthorizedException('Invalid session');

      const clerkUser = await this.clerkClient.getUserDetailsToToken(
        tokenPayload.sub,
      );
      if (!clerkUser) throw new UnauthorizedException('User not found');

      const ownUser = await this.usersService.findOwnUserByClerkId(
        clerkUser.sub,
      );
      if (!ownUser && !allowMissingLocalUser) {
        throw new UnauthorizedException('User not exists');
      }

      request.user = {
        clerk: {
          sub: clerkUser.sub,
          banned: clerkUser.banned,
          locked: clerkUser.locked,
        },
        ownUser: {
          sub: ownUser?.id ?? 0,
          roles: ownUser?.roles ?? [],
        },
      };
      return true;
    } catch (err) {
      console.error('Token verification error:', err);
      throw new UnauthorizedException('Invalid or expired token');
    }
  }
}

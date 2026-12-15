import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import type { Request } from 'express';
import { Observable } from 'rxjs';

import { AuthRolesEnum } from '../constants/Roles.js';
import { NOT_AUTH_KEY } from '../decorators/not-auth-required.decorator.js';
import { ROLES_KEY } from '../decorators/roles.decorator.js';
import { IClerkUserPayload } from '../models/clerk-user.interface.js';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    // check if used a @NotAuthRequired decorator in endpoint request
    const haveNotAuth: boolean = this.reflector.get(
      NOT_AUTH_KEY,
      context.getHandler(),
    );
    if (haveNotAuth) return true;

    const roles: AuthRolesEnum[] = this.reflector.get(
      ROLES_KEY,
      context.getHandler(),
    );
    if (!roles) return true;

    const request = context.switchToHttp().getRequest<Request>();
    const user = request.user as IClerkUserPayload | null;
    if (!user) throw new UnauthorizedException('Unauthorized');

    const isAuth = roles.some((role) => user.ownUser.roles.includes(role));
    if (!isAuth) throw new ForbiddenException('Forbidden');

    return isAuth;
  }
}

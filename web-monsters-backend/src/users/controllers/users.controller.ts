import { Controller, Get, Req } from '@nestjs/common';
import type { Request } from 'express';

import { AuthRolesEnum } from 'src/auth/constants/Roles.js';
import { Auth } from 'src/auth/decorators/auth.decorator.js';
import { Roles } from 'src/auth/decorators/roles.decorator.js';
import { IClerkUserPayload } from 'src/auth/models/clerk-user.interface.js';
import { UsersService } from '../services/users.service.js';

@Auth()
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Roles(AuthRolesEnum.PLAYER, AuthRolesEnum.SUPER_ADMIN)
  @Get('me')
  async getMe(@Req() req: Request) {
    const user = req.user as IClerkUserPayload;
    return this.usersService.findMe(user.clerk.sub, user.ownUser.sub);
  }
}

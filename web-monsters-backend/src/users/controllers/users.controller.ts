import { Body, Controller, Get, Post, Req } from '@nestjs/common';
import type { Request } from 'express';

import { AuthRolesEnum } from '../../auth/constants/Roles.js';
import { Auth } from '../../auth/decorators/auth.decorator.js';
import { Roles } from '../../auth/decorators/roles.decorator.js';
import { IClerkUserPayload } from '../../auth/models/clerk-user.interface.js';
import { AllowMissingLocalUser } from '../../auth/decorators/allow-missing-local-user.decorator.js';
import { UserBootstrapDto } from '../dtos/user.dto.js';
import { UsersService } from '../services/users.service.js';

@Auth()
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Roles(AuthRolesEnum.PLAYER, AuthRolesEnum.SUPER_ADMIN)
  @Get('me')
  getMe(@Req() req: Request) {
    const user = req.user as IClerkUserPayload;
    return this.usersService.findMe(user.clerk.sub, user.ownUser.sub);
  }

  @AllowMissingLocalUser()
  @Post('bootstrap')
  bootstrapUser(@Req() req: Request, @Body() payload: UserBootstrapDto) {
    const user = req.user as Omit<IClerkUserPayload, 'ownUser'>;
    return this.usersService.bootstrapUser(user.clerk.sub, payload);
  }
}

import { Body, Controller, Get, Post, Req } from '@nestjs/common';
import type { Request } from 'express';

import { AuthRolesEnum } from 'src/auth/constants/Roles.js';
import { Auth } from 'src/auth/decorators/auth.decorator.js';
import { Roles } from 'src/auth/decorators/roles.decorator.js';
import { IClerkUserPayload } from 'src/auth/models/clerk-user.interface.js';
import { UsersService } from '../services/users.service.js';
import { UserBootstrapDto } from '../dtos/user.dto.js';
import { NotValidateOwnUser } from 'src/auth/decorators/not-valide-own-user.decorator.js';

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

  @NotValidateOwnUser()
  @Post('bootstrap')
  bootstrapUser(@Req() req: Request, @Body() payload: UserBootstrapDto) {
    const user = req.user as IClerkUserPayload;
    return this.usersService.bootstrapUser(user.clerk.sub, payload);
  }
}

import { SetMetadata } from '@nestjs/common';

import { AuthRolesEnum } from '../constants/Roles.js';

export const ROLES_KEY = 'roles';

export const Roles = (...roles: AuthRolesEnum[]) =>
  SetMetadata(ROLES_KEY, roles);

import { applyDecorators, UseGuards } from '@nestjs/common';

import { RolesGuard } from '../guards/roles.guard.js';

export function Auth() {
  return applyDecorators(UseGuards(RolesGuard));
}

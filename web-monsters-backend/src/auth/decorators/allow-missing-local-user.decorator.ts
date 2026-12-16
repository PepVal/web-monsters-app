import { SetMetadata } from '@nestjs/common';

export const ALLOW_MISSING_LOCAL_USER_KEY = 'allowMissingLocalUser';

export const AllowMissingLocalUser = () =>
  SetMetadata(ALLOW_MISSING_LOCAL_USER_KEY, true);

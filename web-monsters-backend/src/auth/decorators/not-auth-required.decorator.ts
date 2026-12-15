import { SetMetadata } from '@nestjs/common';

export const NOT_AUTH_KEY = 'notAuthRequired';

export const NotAuthRequired = () => SetMetadata(NOT_AUTH_KEY, true);

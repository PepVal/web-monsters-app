import { SetMetadata } from '@nestjs/common';

export const NOT_VALIDATE_OWN_USER_KEY = 'notValidateOwnUser';

export const NotValidateOwnUser = () => SetMetadata(NOT_VALIDATE_OWN_USER_KEY, true);

import { AuthRolesEnum } from '../constants/Roles.js';

export interface IClerkUserPayload {
  clerk: {
    sub: string;
    banned: boolean;
    locked: boolean;
  };
  ownUser: {
    sub: number;
    roles: AuthRolesEnum[];
  };
}

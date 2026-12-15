import { IClerkUserPayload } from './auth/models/clerk-user.interface.js';

declare global {
  namespace Express {
    interface Request {
      user?: IClerkUserPayload;
    }
  }
}

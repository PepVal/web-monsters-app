import { Request, Response, NextFunction } from 'express';
import { Injectable, Logger, NestMiddleware } from '@nestjs/common';

@Injectable()
class LogsMiddleware implements NestMiddleware {
  private readonly logger = new Logger('HTTP');

  use(request: Request, response: Response, next: NextFunction) {
    response.on('finish', () => {
      const { method, originalUrl, headers } = request;
      const { statusCode, statusMessage } = response;

      let watchApp = 'unknown origin';
      if (headers['app-name']) {
        watchApp = `app-name: ${headers['app-name'] as string} v${
          headers['app-version'] as string
        } origin: ${headers.origin?.replace(/http:\/\/|https:\/\//g, '')}`;
      }
      if (watchApp === 'unknown origin') {
        const ips = (headers['X-Forwarded-For'] as string) || 'unknown';
        watchApp = ips.split(',')[0];
      }
      const message = `${method} ${originalUrl} ${statusCode} ${statusMessage} FROM [${watchApp}]`;

      if (statusCode >= 500) {
        return this.logger.error(message);
      }

      if (statusCode >= 400) {
        if (originalUrl !== '/') return this.logger.warn(message);
      }

      if (originalUrl !== '/') return this.logger.log(message);
    });

    next();
  }
}

export default LogsMiddleware;

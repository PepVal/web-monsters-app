import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';

import { AppModule } from './app.module.js';
import { TransformInterceptor } from './common/interceptors/transform.interceptor.js';
import getLogLevels from './common/utils/getLogLevels.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    logger: getLogLevels(process.env.NODE_ENV === 'production'),
  });
  app.setGlobalPrefix('/api');
  // middlewares
  app.use(helmet()); // app.useSecurityHeaders();
  // cors
  app.enableCors({
    origin: process.env.WHITE_LIST?.split(','),
    credentials: true,
  });
  // csrf protection
  app.enableCsrfProtection({
    trustedOrigins: process.env.WHITE_LIST?.split(','),
  });
  app.use(cookieParser());
  // active validations to DTO
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // don't receive incorrect attributes from client requests (only DTO attributes)
      forbidNonWhitelisted: true, // return error if endpoint receive an wrong attribute
      transformOptions: { enableImplicitConversion: true },
    }),
  );
  // active custom serializer (serialize include nesting objects)
  app.useGlobalInterceptors(new TransformInterceptor());

  await app.listen(process.env.PORT ?? 3000, () => {
    console.log('\n=== SERVER STATUS ===');
    console.log('🚀 Server is running on http://localhost:' + process.env.PORT);
    console.log('🌍 Environment:', process.env.NODE_ENV);
    console.log('===================\n');
  });
}
await bootstrap();

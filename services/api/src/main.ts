import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import helmet from 'helmet';
import compression from 'compression';
import * as cors from 'cors';
import rateLimit from 'express-rate-limit';

import { AppModule } from './app.module';
import { AllExceptionsFilter } from './common/filters/all-exceptions.filter';
import { LoggingInterceptor } from './common/interceptors/logging.interceptor';
import { ResponseInterceptor } from './common/interceptors/response.interceptor';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);

  // Security middleware
  app.use(helmet());
  app.use(compression());

  // CORS configuration
  app.use(cors({
    origin: configService.get('CORS_ORIGIN', 'http://localhost:3000').split(','),
    credentials: true,
  }));

  // Rate limiting
  app.use(rateLimit({
    windowMs: configService.get('RATE_LIMIT_WINDOW_MS', 900000), // 15 minutes
    max: configService.get('RATE_LIMIT_MAX_REQUESTS', 100), // limit each IP to 100 requests per windowMs
    message: 'Too many requests from this IP, please try again later.',
  }));

  // Global validation pipe
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
    transformOptions: {
      enableImplicitConversion: true,
    },
  }));

  // Global filters and interceptors
  app.useGlobalFilters(new AllExceptionsFilter());
  app.useGlobalInterceptors(
    new LoggingInterceptor(),
    new ResponseInterceptor(),
  );

  // API prefix
  app.setGlobalPrefix('api/v1');

  const port = configService.get('PORT', 3002);
  await app.listen(port);

  console.log(`🚀 Iminds API is running on: http://localhost:${port}/api/v1`);
  console.log(`📚 GraphQL Playground: http://localhost:${port}/graphql`);
  console.log(`🔍 Health Check: http://localhost:${port}/api/v1/health`);
}

bootstrap();

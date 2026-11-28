import { NestFactory } from '@nestjs/core';
import { ValidationPipe, Logger, HttpStatus } from '@nestjs/common';
import { AppModule } from './app.module';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';
import { TransformInterceptor } from './common/interceptors/transform.interceptor';

async function bootstrap() {
  const logger = new Logger('Bootstrap');
  try {
    const app = await NestFactory.create(AppModule, { logger: ['error', 'warn', 'log'] });

    const port = process.env.PORT || 3000;
    const apiPrefix = process.env.API_PREFIX || '/api/v1';

    // Global Prefix
    app.setGlobalPrefix(apiPrefix.replace(/^\//, ''));

    // CORS Configuration
    app.enableCors({
      origin: true,
      methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
      credentials: true,
    });

    // Global Validation Pipe
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
        errorHttpStatusCode: HttpStatus.UNPROCESSABLE_ENTITY,
      }),
    );

    // Global Interceptors & Exception Filters
    app.useGlobalInterceptors(new TransformInterceptor());
    app.useGlobalFilters(new HttpExceptionFilter());

    await app.listen(port);
    logger.log(`Photography Management API running on http://localhost:${port}/${apiPrefix.replace(/^\//, '')}`);
  } catch (err: any) {
    logger.error(`Bootstrap failed: ${err.message}`);
  }
}

bootstrap();

import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Response, Request } from 'express';

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(HttpExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let errorResponse: any = {
      message: 'Internal server error',
      error: 'InternalServerError',
      details: null,
    };

    if (exception instanceof HttpException) {
      status = exception.getStatus();
      const res = exception.getResponse();

      if (typeof res === 'object' && res !== null) {
        const resObj = res as Record<string, any>;
        errorResponse = {
          message: resObj.message || exception.message,
          error: resObj.error || exception.name,
          details: Array.isArray(resObj.message) ? resObj.message : null,
        };
      } else {
        errorResponse = {
          message: res,
          error: exception.name,
          details: null,
        };
      }
    } else if (exception instanceof Error) {
      this.logger.error(`Unhandled exception: ${exception.message}`, exception.stack);
      errorResponse = {
        message: exception.message,
        error: exception.name,
        details: null,
      };
    }

    const payload = {
      success: false,
      statusCode: status,
      path: request.url,
      error: errorResponse.error,
      message: errorResponse.message,
      details: errorResponse.details,
      timestamp: new Date().toISOString(),
    };

    response.status(status).json(payload);
  }
}

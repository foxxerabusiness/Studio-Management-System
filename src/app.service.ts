import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getSystemStatus() {
    return {
      status: 'online',
      service: 'Photography Management System API',
      version: '1.0.0',
      timestamp: new Date().toISOString(),
    };
  }
}

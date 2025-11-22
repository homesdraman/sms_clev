import { Controller, Get } from '@nestjs/common';

@Controller('api/health')
export class HealthController {
  @Get()
  getHealth() {
    return {
      status: 'Server is running',
      timestamp: new Date().toISOString(),
      service: 'NestJS SMS Sender API',
    };
  }
}
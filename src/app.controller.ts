// src/app.controller.ts
import { Controller, Get } from '@nestjs/common';
import { Public } from './auth/decorators/public.decorator';

@Controller()
export class AppController {
  /**
   * GET /api/v1
   * Health-check público — não requer autenticação.
   * Útil para monitoramento (uptime), load balancers e CI/CD pipelines.
   */
  @Public()
  @Get()
  healthCheck() {
    return {
      service: 'PNS Liturgia Manager API',
      version: '1.0.0',
      status: 'online',
      environment: process.env.NODE_ENV || 'development',
      timestamp: new Date().toISOString(),
    };
  }
}

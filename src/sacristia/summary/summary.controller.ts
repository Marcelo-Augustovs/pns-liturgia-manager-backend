// src/sacristia/summary/summary.controller.ts
import { Controller, Get, UseGuards } from '@nestjs/common';
import { SummaryService } from './summary.service';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('sacristia/summary')
export class SummaryController {
  constructor(private readonly summaryService: SummaryService) {}

  /**
   * GET /api/v1/sacristia/summary
   * Retorna métricas agregadas de toda a sacristia para o dashboard principal.
   * Alimenta os cards de resumo e a seção de alertas do frontend.
   */
  @Get()
  getMetrics() {
    return this.summaryService.getMetrics();
  }
}

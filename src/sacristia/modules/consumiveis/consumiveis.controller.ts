// src/sacristia/modules/consumiveis/consumiveis.controller.ts
import {
  Controller, Get, Post, Put, Patch, Delete,
  Body, Param, Query, HttpCode, HttpStatus, UseGuards,
} from '@nestjs/common';
import { ConsumivelService, UpdateConsumivelDto } from './consumiveis.service';
import { CreateConsumivelDto } from './dto/create-consumivel.dto';
import { QueryInventarioDto } from '../../dto/query-inventario.dto';
import { JwtAuthGuard } from '../../../auth/guards/jwt-auth.guard';
import { Roles } from '../../../auth/decorators/roles.decorator';
import { IsNumber, Min } from 'class-validator';
import { Type } from 'class-transformer';

class UpdateQuantidadeDto {
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  quantidade: number;
}

@UseGuards(JwtAuthGuard)
@Controller('sacristia/consumiveis')
export class ConsumivelController {
  constructor(private readonly consuService: ConsumivelService) {}

  /** GET /api/v1/sacristia/consumiveis */
  @Get()
  findAll(@Query() query: QueryInventarioDto) {
    return this.consuService.findAll({
      search: query.search,
      tipo: query.tipo,
      page: query.page,
      limit: query.limit,
    });
  }

  /**
   * GET /api/v1/sacristia/consumiveis/alertas
   * Retorna todos os consumíveis com alertas calculados dinamicamente
   */
  @Get('alertas')
  getAlertas() {
    return this.consuService.getAlertas();
  }

  /** GET /api/v1/sacristia/consumiveis/:id */
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.consuService.findOne(id);
  }

  /** POST /api/v1/sacristia/consumiveis */
  @Post()
  @Roles('ADMIN', 'SACRISTA')
  @HttpCode(HttpStatus.CREATED)
  create(@Body() dto: CreateConsumivelDto) {
    return this.consuService.create(dto);
  }

  /**
   * POST /api/v1/sacristia/consumiveis/simular-celebracao
   * Desconta o consumo padrão de 1 celebração solene em todos os consumíveis
   */
  @Post('simular-celebracao')
  @Roles('ADMIN', 'SACRISTA')
  @HttpCode(HttpStatus.OK)
  simularCelebracao() {
    return this.consuService.simularCelebracao();
  }

  /** PUT /api/v1/sacristia/consumiveis/:id */
  @Put(':id')
  @Roles('ADMIN', 'SACRISTA')
  update(@Param('id') id: string, @Body() dto: UpdateConsumivelDto) {
    return this.consuService.update(id, dto);
  }

  /**
   * PATCH /api/v1/sacristia/consumiveis/:id/quantidade
   * Ação especializada: atualiza apenas a quantidade (consumo ou reabastecimento)
   */
  @Patch(':id/quantidade')
  @Roles('ADMIN', 'SACRISTA')
  updateQuantidade(
    @Param('id') id: string,
    @Body() dto: UpdateQuantidadeDto,
  ) {
    return this.consuService.updateQuantidade(id, dto.quantidade);
  }

  /** DELETE /api/v1/sacristia/consumiveis/:id */
  @Delete(':id')
  @Roles('ADMIN')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id') id: string) {
    return this.consuService.remove(id);
  }
}

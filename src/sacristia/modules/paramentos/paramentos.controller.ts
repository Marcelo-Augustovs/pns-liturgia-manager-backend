// src/sacristia/modules/paramentos/paramentos.controller.ts
import { Controller, Get, Post, Put, Delete, Body, Param, Query, HttpCode, HttpStatus, UseGuards } from '@nestjs/common';
import { ParamentosService, UpdateParamentoDto } from './paramentos.service';
import { CreateParamentoDto } from './dto/create-paramento.dto';
import { QueryInventarioDto } from '../../dto/query-inventario.dto';
import { JwtAuthGuard } from '../../../auth/guards/jwt-auth.guard';
import { Roles } from '../../../auth/decorators/roles.decorator';

@UseGuards(JwtAuthGuard)
@Controller('sacristia/paramentos')
export class ParamentosController {
  constructor(private readonly paramentosService: ParamentosService) {}

  @Get()
  findAll(@Query() query: QueryInventarioDto) {
    return this.paramentosService.findAll({
      search: query.search,
      status: query.status,
      tipo: query.tipo,
      corLiturgica: query.corLiturgica,
      page: query.page,
      limit: query.limit,
    });
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.paramentosService.findOne(id);
  }

  @Post()
  @Roles('ADMIN', 'SACRISTA')
  @HttpCode(HttpStatus.CREATED)
  create(@Body() dto: CreateParamentoDto) {
    return this.paramentosService.create(dto);
  }

  @Put(':id')
  @Roles('ADMIN', 'SACRISTA')
  update(@Param('id') id: string, @Body() dto: UpdateParamentoDto) {
    return this.paramentosService.update(id, dto);
  }

  @Delete(':id')
  @Roles('ADMIN')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id') id: string) {
    return this.paramentosService.remove(id);
  }
}

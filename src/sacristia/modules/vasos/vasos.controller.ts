// src/sacristia/modules/vasos/vasos.controller.ts
import { Controller, Get, Post, Put, Delete, Body, Param, Query, HttpCode, HttpStatus, UseGuards } from '@nestjs/common';
import { VasosService, UpdateVasoDto } from './vasos.service';
import { CreateVasoDto } from './dto/create-vaso.dto';
import { QueryInventarioDto } from '../../dto/query-inventario.dto';
import { JwtAuthGuard } from '../../../auth/guards/jwt-auth.guard';
import { Roles } from '../../../auth/decorators/roles.decorator';

@UseGuards(JwtAuthGuard)
@Controller('sacristia/vasos')
export class VasosController {
  constructor(private readonly vasosService: VasosService) {}

  @Get()
  findAll(@Query() query: QueryInventarioDto) {
    return this.vasosService.findAll({
      search: query.search,
      status: query.status,
      tipo: query.tipo,
      page: query.page,
      limit: query.limit,
    });
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.vasosService.findOne(id);
  }

  @Post()
  @Roles('ADMIN', 'SACRISTA')
  @HttpCode(HttpStatus.CREATED)
  create(@Body() dto: CreateVasoDto) {
    return this.vasosService.create(dto);
  }

  @Put(':id')
  @Roles('ADMIN', 'SACRISTA')
  update(@Param('id') id: string, @Body() dto: UpdateVasoDto) {
    return this.vasosService.update(id, dto);
  }

  @Delete(':id')
  @Roles('ADMIN')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id') id: string) {
    return this.vasosService.remove(id);
  }
}

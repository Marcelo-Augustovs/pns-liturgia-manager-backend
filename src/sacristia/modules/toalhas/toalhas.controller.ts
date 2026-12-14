// src/sacristia/modules/toalhas/toalhas.controller.ts
import { Controller, Get, Post, Put, Delete, Body, Param, Query, HttpCode, HttpStatus, UseGuards } from '@nestjs/common';
import { ToalhasService, UpdateToalhaDto } from './toalhas.service';
import { CreateToalhaDto } from './dto/create-toalha.dto';
import { QueryInventarioDto } from '../../dto/query-inventario.dto';
import { JwtAuthGuard } from '../../../auth/guards/jwt-auth.guard';
import { Roles } from '../../../auth/decorators/roles.decorator';

@UseGuards(JwtAuthGuard)
@Controller('sacristia/toalhas')
export class ToalhasController {
  constructor(private readonly toalhasService: ToalhasService) {}

  @Get()
  findAll(@Query() query: QueryInventarioDto) {
    return this.toalhasService.findAll({
      search: query.search,
      status: query.status,
      tipo: query.tipo,
      page: query.page,
      limit: query.limit,
    });
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.toalhasService.findOne(id);
  }

  @Post()
  @Roles('ADMIN', 'SACRISTA')
  @HttpCode(HttpStatus.CREATED)
  create(@Body() dto: CreateToalhaDto) {
    return this.toalhasService.create(dto);
  }

  @Put(':id')
  @Roles('ADMIN', 'SACRISTA')
  update(@Param('id') id: string, @Body() dto: UpdateToalhaDto) {
    return this.toalhasService.update(id, dto);
  }

  @Delete(':id')
  @Roles('ADMIN')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id') id: string) {
    return this.toalhasService.remove(id);
  }
}

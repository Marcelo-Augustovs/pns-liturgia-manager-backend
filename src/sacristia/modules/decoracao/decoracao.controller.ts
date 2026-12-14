// src/sacristia/modules/decoracao/decoracao.controller.ts
import { Controller, Get, Post, Put, Delete, Body, Param, Query, HttpCode, HttpStatus, UseGuards } from '@nestjs/common';
import { DecoracaoService, UpdateDecoracaoDto } from './decoracao.service';
import { CreateDecoracaoDto } from './dto/create-decoracao.dto';
import { QueryInventarioDto } from '../../dto/query-inventario.dto';
import { JwtAuthGuard } from '../../../auth/guards/jwt-auth.guard';
import { Roles } from '../../../auth/decorators/roles.decorator';

@UseGuards(JwtAuthGuard)
@Controller('sacristia/decoracao')
export class DecoracaoController {
  constructor(private readonly decoracaoService: DecoracaoService) {}

  @Get()
  findAll(@Query() query: QueryInventarioDto) {
    return this.decoracaoService.findAll({
      search: query.search,
      status: query.status,
      tipo: query.tipo,
      page: query.page,
      limit: query.limit,
    });
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.decoracaoService.findOne(id);
  }

  @Post()
  @Roles('ADMIN', 'SACRISTA')
  @HttpCode(HttpStatus.CREATED)
  create(@Body() dto: CreateDecoracaoDto) {
    return this.decoracaoService.create(dto);
  }

  @Put(':id')
  @Roles('ADMIN', 'SACRISTA')
  update(@Param('id') id: string, @Body() dto: UpdateDecoracaoDto) {
    return this.decoracaoService.update(id, dto);
  }

  @Delete(':id')
  @Roles('ADMIN')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id') id: string) {
    return this.decoracaoService.remove(id);
  }
}

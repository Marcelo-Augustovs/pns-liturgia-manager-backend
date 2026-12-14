// src/sacristia/modules/alfaias/alfaias.controller.ts
import {
  Controller,
  Get,
  Post,
  Put,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  HttpCode,
  HttpStatus,
  UseGuards,
} from '@nestjs/common';
import { AlfaiasService, UpdateAlfaiaDto } from './alfaias.service';
import { CreateAlfaiaDto, AlfaiaEtapaEnum } from './dto/create-alfaia.dto';
import { QueryInventarioDto } from '../../dto/query-inventario.dto';
import { JwtAuthGuard } from '../../../auth/guards/jwt-auth.guard';
import { Roles } from '../../../auth/decorators/roles.decorator';
import { IsEnum } from 'class-validator';

class UpdateEtapaDto {
  @IsEnum(AlfaiaEtapaEnum)
  etapaLavagem: AlfaiaEtapaEnum;
}

@UseGuards(JwtAuthGuard)
@Controller('sacristia/alfaias')
export class AlfaiasController {
  constructor(private readonly alfaiasService: AlfaiasService) {}

  /** GET /api/v1/sacristia/alfaias */
  @Get()
  findAll(@Query() query: QueryInventarioDto) {
    return this.alfaiasService.findAll({
      search: query.search,
      etapa: query.etapa,
      tipo: query.tipo,
      page: query.page,
      limit: query.limit,
    });
  }

  /** GET /api/v1/sacristia/alfaias/:id */
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.alfaiasService.findOne(id);
  }

  /** POST /api/v1/sacristia/alfaias */
  @Post()
  @Roles('ADMIN', 'SACRISTA')
  @HttpCode(HttpStatus.CREATED)
  create(@Body() dto: CreateAlfaiaDto) {
    return this.alfaiasService.create(dto);
  }

  /** PUT /api/v1/sacristia/alfaias/:id */
  @Put(':id')
  @Roles('ADMIN', 'SACRISTA')
  update(@Param('id') id: string, @Body() dto: UpdateAlfaiaDto) {
    return this.alfaiasService.update(id, dto);
  }

  /**
   * PATCH /api/v1/sacristia/alfaias/:id/etapa
   * Ação especializada: avança/retrocede a etapa de lavagem ritual das alfaias
   */
  @Patch(':id/etapa')
  @Roles('ADMIN', 'SACRISTA')
  updateEtapa(
    @Param('id') id: string,
    @Body() dto: UpdateEtapaDto,
  ) {
    return this.alfaiasService.updateEtapa(id, dto.etapaLavagem);
  }

  /** DELETE /api/v1/sacristia/alfaias/:id */
  @Delete(':id')
  @Roles('ADMIN')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id') id: string) {
    return this.alfaiasService.remove(id);
  }
}

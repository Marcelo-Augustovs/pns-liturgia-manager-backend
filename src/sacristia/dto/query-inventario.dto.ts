// src/sacristia/dto/query-inventario.dto.ts
import { IsOptional, IsString, IsEnum, IsInt, Min, Max } from 'class-validator';
import { Type } from 'class-transformer';

export enum SacristiaModuloEnum {
  ALFAIAS = 'alfaias',
  TOALHAS = 'toalhas',
  PARAMENTOS = 'paramentos',
  VASOS = 'vasos',
  CONSUMIVEIS = 'consumiveis',
  DECORACAO = 'decoracao',
}

export class QueryInventarioDto {
  @IsOptional()
  @IsEnum(SacristiaModuloEnum, {
    message: 'modulo deve ser um dos valores: alfaias, toalhas, paramentos, vasos, consumiveis, decoracao',
  })
  modulo?: SacristiaModuloEnum;

  @IsOptional()
  @IsString()
  search?: string;

  @IsOptional()
  @IsString()
  status?: string;

  @IsOptional()
  @IsString()
  etapa?: string;

  @IsOptional()
  @IsString()
  tipo?: string;

  @IsOptional()
  @IsString()
  corLiturgica?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number = 1;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  limit?: number = 20;

  @IsOptional()
  @IsString()
  orderBy?: string = 'updatedAt';

  @IsOptional()
  @IsEnum(['asc', 'desc'])
  order?: 'asc' | 'desc' = 'desc';
}

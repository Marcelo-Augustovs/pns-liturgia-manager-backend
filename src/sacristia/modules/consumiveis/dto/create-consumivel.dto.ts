// src/sacristia/modules/consumiveis/dto/create-consumivel.dto.ts
import {
  IsString,
  IsEnum,
  IsNumber,
  IsOptional,
  Min,
  MaxLength,
} from 'class-validator';

// Mapeado de ItemConsumivel.tipo no frontend
export enum ConsumivelTipoEnum {
  HOSTIAS = 'hostias',
  VINHO = 'vinho',
  INCENSO = 'incenso',
  CARVAO = 'carvao',
}

// Mapeado de ItemConsumivel.unidadeMedida no frontend
export enum UnidadeMedidaEnum {
  UNIDADES = 'unidades',
  GARRAFAS = 'garrafas',
  GRAMAS = 'gramas',
}

export class CreateConsumivelDto {
  @IsString()
  @MaxLength(200)
  nome: string;

  @IsEnum(ConsumivelTipoEnum, {
    message: 'tipo deve ser: hostias, vinho, incenso ou carvao',
  })
  tipo: ConsumivelTipoEnum;

  @IsNumber()
  @Min(0)
  quantidadeAtual: number;

  @IsEnum(UnidadeMedidaEnum, {
    message: 'unidadeMedida deve ser: unidades, garrafas ou gramas',
  })
  unidadeMedida: UnidadeMedidaEnum;

  @IsNumber()
  @Min(1)
  capacidadeMaxima: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  taxaConsumoPorDia?: number;

  @IsNumber()
  @Min(0)
  taxaConsumoPorCelebracao: number;

  @IsNumber()
  @Min(0)
  alertaMinimo: number;

  @IsOptional()
  @IsString()
  imagem?: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  observacao?: string;
}

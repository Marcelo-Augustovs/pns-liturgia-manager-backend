// src/sacristia/modules/paramentos/dto/create-paramento.dto.ts
import {
  IsString,
  IsEnum,
  IsOptional,
  MinLength,
  MaxLength,
} from 'class-validator';

// Mapeado de ItemParamento.status no frontend
export enum ParamentoStatusEnum {
  EM_USO = 'em_uso',
  GUARDADO = 'guardado',
  EM_MANUTENCAO = 'em_manutencao',
  LAVANDERIA = 'lavanderia',
}

// Mapeado de ItemParamento.tipo no frontend
export enum ParamentoTipoEnum {
  VEU_CALICE = 'Véu de Cálice',
  CASULA = 'Casula',
  ALVA = 'Alva',
  ESTOLA = 'Estola',
  CAPA_ASPERGES = 'Capa de Asperges',
}

// Mapeado de ItemParamento.corLiturgica no frontend
export enum CorLiturgicaEnum {
  VERDE = 'Verde',
  ROXO = 'Roxo',
  BRANCO = 'Branco',
  VERMELHO = 'Vermelho',
  ROSA = 'Rosa',
  DOURADO = 'Dourado',
}

export class CreateParamentoDto {
  @IsString()
  @MinLength(2)
  @MaxLength(100)
  codigo: string;

  @IsString()
  @MinLength(3)
  @MaxLength(200)
  nome: string;

  @IsEnum(ParamentoTipoEnum, {
    message: 'tipo deve ser: Véu de Cálice, Casula, Alva, Estola ou Capa de Asperges',
  })
  tipo: ParamentoTipoEnum;

  @IsEnum(CorLiturgicaEnum, {
    message: 'corLiturgica deve ser: Verde, Roxo, Branco, Vermelho, Rosa ou Dourado',
  })
  corLiturgica: CorLiturgicaEnum;

  @IsEnum(ParamentoStatusEnum, {
    message: 'status deve ser: em_uso, guardado, em_manutencao ou lavanderia',
  })
  status: ParamentoStatusEnum;

  @IsString()
  @MinLength(3)
  @MaxLength(200)
  localizacao: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  observacao?: string;

  @IsOptional()
  @IsString()
  imagem?: string;

  // Campos opcionais do modal de detalhes
  @IsOptional()
  @IsString()
  @MaxLength(2000)
  descricao?: string;

  @IsOptional()
  @IsString()
  @MaxLength(2000)
  historia?: string;

  @IsOptional()
  @IsString()
  @MaxLength(2000)
  simbolismoLiturgico?: string;

  @IsOptional()
  @IsString()
  material?: string;

  @IsOptional()
  @IsString()
  codigoPatrimonial?: string;

  @IsOptional()
  @IsString()
  dataAquisicao?: string;

  @IsOptional()
  @IsString()
  responsavel?: string;
}

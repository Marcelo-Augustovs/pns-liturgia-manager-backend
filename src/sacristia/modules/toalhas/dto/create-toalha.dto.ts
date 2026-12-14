// src/sacristia/modules/toalhas/dto/create-toalha.dto.ts
import {
  IsString,
  IsEnum,
  IsOptional,
  MinLength,
  MaxLength,
} from 'class-validator';

// Mapeado de ItemToalha.status no frontend
export enum ToalhaStatusEnum {
  EM_USO = 'em_uso',
  AGUARDANDO_LAVAGEM = 'aguardando_lavagem',
  PASSAR = 'passar',
  GUARDADA = 'guardada',
  EM_MANUTENCAO = 'em_manutencao',
}

// Mapeado de ItemToalha.tipo no frontend
export enum ToalhaTipoEnum {
  ALTAR = 'Toalhas do Altar',
  SANTISSIMO = 'Toalhas do Santíssimo',
  COMUNHAO = 'Toalhas da Comunhão',
  PALIO_CONOPU = 'Pálio/Conopéu',
}

export class CreateToalhaDto {
  @IsString()
  @MinLength(2)
  @MaxLength(100)
  codigo: string;

  @IsString()
  @MinLength(3)
  @MaxLength(200)
  nome: string;

  @IsEnum(ToalhaTipoEnum, {
    message: 'tipo deve ser: Toalhas do Altar, Toalhas do Santíssimo, Toalhas da Comunhão ou Pálio/Conopéu',
  })
  tipo: ToalhaTipoEnum;

  @IsEnum(ToalhaStatusEnum, {
    message: 'status deve ser: em_uso, aguardando_lavagem, passar, guardada ou em_manutencao',
  })
  status: ToalhaStatusEnum;

  @IsOptional()
  @IsString()
  @MaxLength(50)
  corLiturgica?: string;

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

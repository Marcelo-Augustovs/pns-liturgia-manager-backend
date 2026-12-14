// src/sacristia/modules/vasos/dto/create-vaso.dto.ts
import {
  IsString,
  IsEnum,
  IsOptional,
  MinLength,
  MaxLength,
} from 'class-validator';

// Mapeado de ItemVasoSagrado.status no frontend
export enum VasoStatusEnum {
  EM_USO = 'em_uso',
  GUARDADO = 'guardado',
  EM_MANUTENCAO = 'em_manutencao',
  HIGIENIZACAO = 'higienizacao',
}

// Mapeado de ItemVasoSagrado.tipo no frontend
export enum VasoTipoEnum {
  CALICE = 'Cálice',
  PATENA = 'Patena',
  AMBULA_CIBORO = 'Âmbula (Cibório)',
  GALHETAS = 'Galhetas',
  CUSTODIA_OSTENSORIO = 'Custódia/Ostensório',
  TECA = 'Teca',
}

export class CreateVasoDto {
  @IsString()
  @MinLength(2)
  @MaxLength(100)
  codigo: string;

  @IsString()
  @MinLength(3)
  @MaxLength(200)
  nome: string;

  @IsEnum(VasoTipoEnum, {
    message: 'tipo deve ser: Cálice, Patena, Âmbula (Cibório), Galhetas, Custódia/Ostensório ou Teca',
  })
  tipo: VasoTipoEnum;

  @IsString()
  @MinLength(3)
  @MaxLength(200)
  material: string;

  @IsEnum(VasoStatusEnum, {
    message: 'status deve ser: em_uso, guardado, em_manutencao ou higienizacao',
  })
  status: VasoStatusEnum;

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

  // Campos opcionais do modal de detalhes (mapeados de ItemInventario em vasos.ts)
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
  codigoPatrimonial?: string;

  @IsOptional()
  @IsString()
  dataAquisicao?: string;

  @IsOptional()
  @IsString()
  responsavel?: string;
}

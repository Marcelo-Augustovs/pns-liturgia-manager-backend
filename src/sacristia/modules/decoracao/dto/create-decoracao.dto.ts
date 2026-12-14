// src/sacristia/modules/decoracao/dto/create-decoracao.dto.ts
import {
  IsString,
  IsEnum,
  IsOptional,
  MinLength,
  MaxLength,
} from 'class-validator';

// Mapeado de ItemDecoracao.status no frontend
export enum DecoracaoStatusEnum {
  EM_USO = 'em_uso',
  GUARDADO = 'guardado',
  EM_MANUTENCAO = 'em_manutencao',
}

// Mapeado de ItemDecoracao.tipo no frontend
export enum DecoracaoTipoEnum {
  TAPETE = 'Tapete',
  SUPORTE = 'Suporte',
  BANQUINHO = 'Banquinho',
  QUADRO_SACRO = 'Quadro Sacro',
  IMAGEM_SACRA = 'Imagem Sacra',
  CASTICAI = 'Castiçal',
}

export class CreateDecoracaoDto {
  @IsString()
  @MinLength(2)
  @MaxLength(100)
  codigo: string;

  @IsString()
  @MinLength(3)
  @MaxLength(200)
  nome: string;

  @IsEnum(DecoracaoTipoEnum, {
    message: 'tipo deve ser: Tapete, Suporte, Banquinho, Quadro Sacro, Imagem Sacra ou Castiçal',
  })
  tipo: DecoracaoTipoEnum;

  @IsEnum(DecoracaoStatusEnum, {
    message: 'status deve ser: em_uso, guardado ou em_manutencao',
  })
  status: DecoracaoStatusEnum;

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

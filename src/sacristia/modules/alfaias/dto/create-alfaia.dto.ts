// src/sacristia/modules/alfaias/dto/create-alfaia.dto.ts
import {
  IsString,
  IsEnum,
  IsOptional,
  MinLength,
  MaxLength,
} from 'class-validator';

// Mapeado de AlfaiaEtapa no frontend: types/sacristia.ts
export enum AlfaiaEtapaEnum {
  USO = 'uso',
  AGUA1 = 'agua1',
  AGUA2 = 'agua2',
  AGUA3 = 'agua3',
  PASSAR = 'passar',
  GUARDADA = 'guardada',
}

// Mapeado de ItemAlfaia.tipo no frontend
export enum AlfaiaTipoEnum {
  SANGUINEO = 'Sanguíneo',
  CORPORAL = 'Corporal',
  PALA = 'Pala',
  MANUSTERGIO = 'Manustérgio',
}

export class CreateAlfaiaDto {
  @IsString()
  @MinLength(2)
  @MaxLength(100)
  codigo: string;

  @IsString()
  @MinLength(3)
  @MaxLength(200)
  nome: string;

  @IsEnum(AlfaiaTipoEnum, {
    message: 'tipo deve ser: Sanguíneo, Corporal, Pala ou Manustérgio',
  })
  tipo: AlfaiaTipoEnum;

  @IsEnum(AlfaiaEtapaEnum, {
    message: 'etapaLavagem deve ser: uso, agua1, agua2, agua3, passar ou guardada',
  })
  etapaLavagem: AlfaiaEtapaEnum;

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

  // Campos opcionais do modal de detalhes (mapeados de ItemInventario)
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

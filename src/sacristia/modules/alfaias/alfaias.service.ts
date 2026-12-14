// src/sacristia/modules/alfaias/alfaias.service.ts
import {
  Injectable,
  NotFoundException,
  Logger,
} from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';
import { CreateAlfaiaDto } from './dto/create-alfaia.dto';
import {
  IsString,
  IsEnum,
  IsOptional,
  MaxLength,
} from 'class-validator';
import { AlfaiaEtapaEnum, AlfaiaTipoEnum } from './dto/create-alfaia.dto';

// UpdateDto manual — todos os campos opcionais (equivalente a PartialType(CreateAlfaiaDto))
export class UpdateAlfaiaDto {
  @IsOptional() @IsString() @MaxLength(100) codigo?: string;
  @IsOptional() @IsString() @MaxLength(200) nome?: string;
  @IsOptional() @IsEnum(AlfaiaTipoEnum) tipo?: AlfaiaTipoEnum;
  @IsOptional() @IsEnum(AlfaiaEtapaEnum) etapaLavagem?: AlfaiaEtapaEnum;
  @IsOptional() @IsString() @MaxLength(200) localizacao?: string;
  @IsOptional() @IsString() @MaxLength(500) observacao?: string;
  @IsOptional() @IsString() imagem?: string;
  @IsOptional() @IsString() @MaxLength(2000) descricao?: string;
  @IsOptional() @IsString() @MaxLength(2000) historia?: string;
  @IsOptional() @IsString() @MaxLength(2000) simbolismoLiturgico?: string;
  @IsOptional() @IsString() material?: string;
  @IsOptional() @IsString() codigoPatrimonial?: string;
  @IsOptional() @IsString() dataAquisicao?: string;
  @IsOptional() @IsString() responsavel?: string;
}

@Injectable()
export class AlfaiasService {
  private readonly logger = new Logger(AlfaiasService.name);

  constructor(private readonly prisma: PrismaService) {}

  async findAll(query: { search?: string; etapa?: string; tipo?: string; page?: number; limit?: number }) {
    const { search, etapa, tipo, page = 1, limit = 20 } = query;
    const skip = (page - 1) * limit;

    const where: any = {};
    if (search) {
      where.OR = [
        { nome: { contains: search } },
        { codigo: { contains: search } },
        { localizacao: { contains: search } },
      ];
    }
    if (etapa) where.etapaLavagem = etapa;
    if (tipo) where.tipo = tipo;

    const [items, total] = await this.prisma.$transaction([
      this.prisma.alfaia.findMany({
        where,
        skip,
        take: limit,
        orderBy: { updatedAt: 'desc' },
      }),
      this.prisma.alfaia.count({ where }),
    ]);

    return {
      items,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findOne(id: string) {
    const alfaia = await this.prisma.alfaia.findUnique({ where: { id } });
    if (!alfaia) {
      throw new NotFoundException(`Alfaia com ID "${id}" não encontrada.`);
    }
    return alfaia;
  }

  async create(dto: CreateAlfaiaDto) {
    return this.prisma.alfaia.create({ data: dto });
  }

  async update(id: string, dto: UpdateAlfaiaDto) {
    await this.findOne(id); // Lança 404 se não existir
    return this.prisma.alfaia.update({
      where: { id },
      data: { ...dto, updatedAt: new Date() },
    });
  }

  async updateEtapa(id: string, etapaLavagem: string) {
    await this.findOne(id);
    return this.prisma.alfaia.update({
      where: { id },
      data: { etapaLavagem: etapaLavagem as any, updatedAt: new Date() },
    });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.alfaia.delete({ where: { id } });
  }
}

// src/sacristia/modules/paramentos/paramentos.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';
import { CreateParamentoDto, ParamentoStatusEnum, ParamentoTipoEnum, CorLiturgicaEnum } from './dto/create-paramento.dto';
import { IsString, IsEnum, IsOptional, MaxLength } from 'class-validator';

// UpdateDto manual — todos os campos opcionais (equivalente a PartialType(CreateParamentoDto))
export class UpdateParamentoDto {
  @IsOptional() @IsString() @MaxLength(100) codigo?: string;
  @IsOptional() @IsString() @MaxLength(200) nome?: string;
  @IsOptional() @IsEnum(ParamentoTipoEnum) tipo?: ParamentoTipoEnum;
  @IsOptional() @IsEnum(CorLiturgicaEnum) corLiturgica?: CorLiturgicaEnum;
  @IsOptional() @IsEnum(ParamentoStatusEnum) status?: ParamentoStatusEnum;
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
export class ParamentosService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(query: { search?: string; status?: string; tipo?: string; corLiturgica?: string; page?: number; limit?: number }) {
    const { search, status, tipo, corLiturgica, page = 1, limit = 20 } = query;
    const skip = (page - 1) * limit;

    const where: any = {};
    if (search) {
      where.OR = [
        { nome: { contains: search } },
        { codigo: { contains: search } },
        { localizacao: { contains: search } },
      ];
    }
    if (status) where.status = status;
    if (tipo) where.tipo = tipo;
    if (corLiturgica) where.corLiturgica = corLiturgica;

    const [items, total] = await this.prisma.$transaction([
      this.prisma.paramento.findMany({ where, skip, take: limit, orderBy: { updatedAt: 'desc' } }),
      this.prisma.paramento.count({ where }),
    ]);

    return { items, total, page, limit, totalPages: Math.ceil(total / limit) };
  }

  async findOne(id: string) {
    const paramento = await this.prisma.paramento.findUnique({ where: { id } });
    if (!paramento) throw new NotFoundException(`Paramento com ID "${id}" não encontrado.`);
    return paramento;
  }

  async create(dto: CreateParamentoDto) {
    return this.prisma.paramento.create({ data: dto });
  }

  async update(id: string, dto: UpdateParamentoDto) {
    await this.findOne(id);
    return this.prisma.paramento.update({ where: { id }, data: { ...dto, updatedAt: new Date() } });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.paramento.delete({ where: { id } });
  }
}

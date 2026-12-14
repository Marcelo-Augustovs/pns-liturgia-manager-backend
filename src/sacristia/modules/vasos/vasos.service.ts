// src/sacristia/modules/vasos/vasos.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';
import { CreateVasoDto, VasoStatusEnum, VasoTipoEnum } from './dto/create-vaso.dto';
import { IsString, IsEnum, IsOptional, MaxLength } from 'class-validator';

// UpdateDto manual — todos os campos opcionais
export class UpdateVasoDto {
  @IsOptional() @IsString() @MaxLength(100) codigo?: string;
  @IsOptional() @IsString() @MaxLength(200) nome?: string;
  @IsOptional() @IsEnum(VasoTipoEnum) tipo?: VasoTipoEnum;
  @IsOptional() @IsString() @MaxLength(100) material?: string;
  @IsOptional() @IsEnum(VasoStatusEnum) status?: VasoStatusEnum;
  @IsOptional() @IsString() @MaxLength(200) localizacao?: string;
  @IsOptional() @IsString() @MaxLength(500) observacao?: string;
  @IsOptional() @IsString() imagem?: string;
  @IsOptional() @IsString() @MaxLength(2000) descricao?: string;
  @IsOptional() @IsString() @MaxLength(2000) historia?: string;
  @IsOptional() @IsString() @MaxLength(2000) simbolismoLiturgico?: string;
  @IsOptional() @IsString() codigoPatrimonial?: string;
  @IsOptional() @IsString() dataAquisicao?: string;
  @IsOptional() @IsString() responsavel?: string;
}

@Injectable()
export class VasosService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(query: { search?: string; status?: string; tipo?: string; page?: number; limit?: number }) {
    const { search, status, tipo, page = 1, limit = 20 } = query;
    const skip = (page - 1) * limit;

    const where: any = {};
    if (search) {
      where.OR = [
        { nome: { contains: search } },
        { codigo: { contains: search } },
        { material: { contains: search } },
        { localizacao: { contains: search } },
      ];
    }
    if (status) where.status = status;
    if (tipo) where.tipo = tipo;

    const [items, total] = await this.prisma.$transaction([
      this.prisma.vasoSagrado.findMany({ where, skip, take: limit, orderBy: { updatedAt: 'desc' } }),
      this.prisma.vasoSagrado.count({ where }),
    ]);

    return { items, total, page, limit, totalPages: Math.ceil(total / limit) };
  }

  async findOne(id: string) {
    const vaso = await this.prisma.vasoSagrado.findUnique({ where: { id } });
    if (!vaso) throw new NotFoundException(`Vaso sagrado com ID "${id}" não encontrado.`);
    return vaso;
  }

  async create(dto: CreateVasoDto) {
    return this.prisma.vasoSagrado.create({ data: dto });
  }

  async update(id: string, dto: UpdateVasoDto) {
    await this.findOne(id);
    return this.prisma.vasoSagrado.update({ where: { id }, data: { ...dto, updatedAt: new Date() } });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.vasoSagrado.delete({ where: { id } });
  }
}

// src/sacristia/modules/toalhas/toalhas.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';
import { CreateToalhaDto, ToalhaStatusEnum, ToalhaTipoEnum } from './dto/create-toalha.dto';
import { IsString, IsEnum, IsOptional, MaxLength } from 'class-validator';

// UpdateDto manual — todos os campos opcionais (equivalente a PartialType(CreateToalhaDto))
export class UpdateToalhaDto {
  @IsOptional() @IsString() @MaxLength(100) codigo?: string;
  @IsOptional() @IsString() @MaxLength(200) nome?: string;
  @IsOptional() @IsEnum(ToalhaTipoEnum) tipo?: ToalhaTipoEnum;
  @IsOptional() @IsEnum(ToalhaStatusEnum) status?: ToalhaStatusEnum;
  @IsOptional() @IsString() @MaxLength(50) corLiturgica?: string;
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
export class ToalhasService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(query: { search?: string; status?: string; tipo?: string; page?: number; limit?: number }) {
    const { search, status, tipo, page = 1, limit = 20 } = query;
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

    const [items, total] = await this.prisma.$transaction([
      this.prisma.toalha.findMany({ where, skip, take: limit, orderBy: { updatedAt: 'desc' } }),
      this.prisma.toalha.count({ where }),
    ]);

    return { items, total, page, limit, totalPages: Math.ceil(total / limit) };
  }

  async findOne(id: string) {
    const toalha = await this.prisma.toalha.findUnique({ where: { id } });
    if (!toalha) throw new NotFoundException(`Toalha com ID "${id}" não encontrada.`);
    return toalha;
  }

  async create(dto: CreateToalhaDto) {
    return this.prisma.toalha.create({ data: dto });
  }

  async update(id: string, dto: UpdateToalhaDto) {
    await this.findOne(id);
    return this.prisma.toalha.update({ where: { id }, data: { ...dto, updatedAt: new Date() } });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.toalha.delete({ where: { id } });
  }
}

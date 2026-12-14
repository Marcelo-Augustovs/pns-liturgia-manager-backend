// src/sacristia/modules/decoracao/decoracao.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';
import { CreateDecoracaoDto, DecoracaoStatusEnum, DecoracaoTipoEnum } from './dto/create-decoracao.dto';
import { IsString, IsEnum, IsOptional, MaxLength } from 'class-validator';

// UpdateDto manual — todos os campos opcionais
export class UpdateDecoracaoDto {
  @IsOptional() @IsString() @MaxLength(100) codigo?: string;
  @IsOptional() @IsString() @MaxLength(200) nome?: string;
  @IsOptional() @IsEnum(DecoracaoTipoEnum) tipo?: DecoracaoTipoEnum;
  @IsOptional() @IsEnum(DecoracaoStatusEnum) status?: DecoracaoStatusEnum;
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
export class DecoracaoService {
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
      this.prisma.decoracao.findMany({ where, skip, take: limit, orderBy: { updatedAt: 'desc' } }),
      this.prisma.decoracao.count({ where }),
    ]);

    return { items, total, page, limit, totalPages: Math.ceil(total / limit) };
  }

  async findOne(id: string) {
    const item = await this.prisma.decoracao.findUnique({ where: { id } });
    if (!item) throw new NotFoundException(`Item de decoração com ID "${id}" não encontrado.`);
    return item;
  }

  async create(dto: CreateDecoracaoDto) {
    return this.prisma.decoracao.create({ data: dto });
  }

  async update(id: string, dto: UpdateDecoracaoDto) {
    await this.findOne(id);
    return this.prisma.decoracao.update({ where: { id }, data: { ...dto, updatedAt: new Date() } });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.decoracao.delete({ where: { id } });
  }
}

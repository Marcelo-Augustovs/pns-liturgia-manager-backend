// src/sacristia/modules/consumiveis/consumiveis.service.ts
import { Injectable, NotFoundException, Logger } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';
import { CreateConsumivelDto, ConsumivelTipoEnum, UnidadeMedidaEnum } from './dto/create-consumivel.dto';
import { IsString, IsEnum, IsNumber, IsOptional, Min, MaxLength } from 'class-validator';

// UpdateDto manual — todos os campos opcionais
export class UpdateConsumivelDto {
  @IsOptional() @IsString() @MaxLength(200) nome?: string;
  @IsOptional() @IsEnum(ConsumivelTipoEnum) tipo?: ConsumivelTipoEnum;
  @IsOptional() @IsNumber() @Min(0) quantidadeAtual?: number;
  @IsOptional() @IsEnum(UnidadeMedidaEnum) unidadeMedida?: UnidadeMedidaEnum;
  @IsOptional() @IsNumber() @Min(1) capacidadeMaxima?: number;
  @IsOptional() @IsNumber() @Min(0) taxaConsumoPorDia?: number;
  @IsOptional() @IsNumber() @Min(0) taxaConsumoPorCelebracao?: number;
  @IsOptional() @IsNumber() @Min(0) alertaMinimo?: number;
  @IsOptional() @IsString() imagem?: string;
  @IsOptional() @IsString() @MaxLength(500) observacao?: string;
}

export interface AlertaConsumivel {
  id: string;
  nome: string;
  tipo: string;
  quantidadeAtual: number;
  alertaMinimo: number;
  unidadeMedida: string;
  diasRestantes: number | null;
  severidade: 'critical' | 'warning' | 'ok';
  percentual: number;
}

@Injectable()
export class ConsumivelService {
  private readonly logger = new Logger(ConsumivelService.name);

  constructor(private readonly prisma: PrismaService) {}

  async findAll(query: { search?: string; tipo?: string; page?: number; limit?: number }) {
    const { search, tipo, page = 1, limit = 20 } = query;
    const skip = (page - 1) * limit;

    const where: any = {};
    if (search) {
      where.OR = [
        { nome: { contains: search } },
      ];
    }
    if (tipo) where.tipo = tipo;

    const [items, total] = await this.prisma.$transaction([
      this.prisma.consumivel.findMany({ where, skip, take: limit, orderBy: { updatedAt: 'desc' } }),
      this.prisma.consumivel.count({ where }),
    ]);

    return { items, total, page, limit, totalPages: Math.ceil(total / limit) };
  }

  async findOne(id: string) {
    const item = await this.prisma.consumivel.findUnique({ where: { id } });
    if (!item) throw new NotFoundException(`Consumível com ID "${id}" não encontrado.`);
    return item;
  }

  async create(dto: CreateConsumivelDto) {
    return this.prisma.consumivel.create({ data: dto });
  }

  async update(id: string, dto: UpdateConsumivelDto) {
    await this.findOne(id);
    return this.prisma.consumivel.update({ where: { id }, data: { ...dto, updatedAt: new Date() } });
  }

  /**
   * Atualiza somente a quantidade atual (consumo ou reabastecimento)
   */
  async updateQuantidade(id: string, quantidade: number) {
    await this.findOne(id);
    return this.prisma.consumivel.update({
      where: { id },
      data: { quantidadeAtual: quantidade, updatedAt: new Date() },
    });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.consumivel.delete({ where: { id } });
  }

  /**
   * Simula o consumo de 1 Missa Solene (desconta taxaConsumoPorCelebracao em transação)
   */
  async simularCelebracao() {
    const todos = await this.prisma.consumivel.findMany();
    const now = new Date();

    const atualizados = await this.prisma.$transaction(
      todos.map((item) => {
        const novaQtd = Math.max(
          0,
          Number((item.quantidadeAtual - item.taxaConsumoPorCelebracao).toFixed(2)),
        );
        return this.prisma.consumivel.update({
          where: { id: item.id },
          data: { quantidadeAtual: novaQtd, updatedAt: now },
        });
      }),
    );

    return atualizados;
  }

  /**
   * Retorna todos os consumíveis com alertas calculados dinamicamente.
   * Calcula: dias restantes, percentual de estoque e severidade do alerta.
   * Espelha a lógica de alertas do frontend (summaryData.ts / INITIAL_ALERTS).
   */
  async getAlertas(): Promise<AlertaConsumivel[]> {
    const todos = await this.prisma.consumivel.findMany({
      orderBy: { quantidadeAtual: 'asc' },
    });

    return todos.map((item) => {
      const percentual = item.capacidadeMaxima > 0
        ? Math.round((item.quantidadeAtual / item.capacidadeMaxima) * 100)
        : 0;

      const diasRestantes = item.taxaConsumoPorDia && item.taxaConsumoPorDia > 0
        ? Math.floor(item.quantidadeAtual / item.taxaConsumoPorDia)
        : null;

      let severidade: 'critical' | 'warning' | 'ok' = 'ok';
      if (item.quantidadeAtual <= item.alertaMinimo * 0.5) {
        severidade = 'critical';
      } else if (item.quantidadeAtual <= item.alertaMinimo) {
        severidade = 'warning';
      }

      return {
        id: item.id,
        nome: item.nome,
        tipo: item.tipo,
        quantidadeAtual: item.quantidadeAtual,
        alertaMinimo: item.alertaMinimo,
        unidadeMedida: item.unidadeMedida,
        diasRestantes,
        severidade,
        percentual,
      };
    });
  }
}

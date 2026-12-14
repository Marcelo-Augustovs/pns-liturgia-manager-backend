// src/sacristia/summary/summary.service.ts
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { ConsumivelService } from '../modules/consumiveis/consumiveis.service';

/**
 * Summary Service — Agrega métricas de todos os módulos da sacristia.
 * Equivale aos dados em summaryData.ts e INITIAL_ALERTS do frontend.
 */
@Injectable()
export class SummaryService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly consumivelService: ConsumivelService,
  ) {}

  async getMetrics() {
    // Busca contagens em paralelo com $transaction para performance
    const [
      totalAlfaias,
      totalToalhas,
      totalParamentos,
      totalVasos,
      totalConsumiveis,
      totalDecoracao,

      // Em uso ativo
      alfaiasEmUso,
      toalhasEmUso,
      paramentosEmUso,
      vasosEmUso,
      decoracaoEmUso,

      // Em lavagem / purificação / higienização
      alfaiasEmLavagem,
      toalhasEmLavagem,
      paramentosEmLavagem,
      vasosEmHigienizacao,

      // Itens em manutenção
      toalhasManutencao,
      paramentosManutencao,
      vasosManutencao,
      decoracaoManutencao,

      // Itens que geram alertas operacionais (além dos consumíveis)
      alfaiasAgua3,
      toalhasAguardandoLavagem,
    ] = await this.prisma.$transaction([
      this.prisma.alfaia.count(),
      this.prisma.toalha.count(),
      this.prisma.paramento.count(),
      this.prisma.vasoSagrado.count(),
      this.prisma.consumivel.count(),
      this.prisma.decoracao.count(),

      this.prisma.alfaia.count({ where: { etapaLavagem: 'uso' } }),
      this.prisma.toalha.count({ where: { status: 'em_uso' } }),
      this.prisma.paramento.count({ where: { status: 'em_uso' } }),
      this.prisma.vasoSagrado.count({ where: { status: 'em_uso' } }),
      this.prisma.decoracao.count({ where: { status: 'em_uso' } }),

      this.prisma.alfaia.count({
        where: { etapaLavagem: { in: ['agua1', 'agua2', 'agua3', 'passar'] } },
      }),
      this.prisma.toalha.count({
        where: { status: { in: ['aguardando_lavagem', 'passar'] } },
      }),
      this.prisma.paramento.count({ where: { status: 'lavanderia' } }),
      this.prisma.vasoSagrado.count({ where: { status: 'higienizacao' } }),

      this.prisma.toalha.count({ where: { status: 'em_manutencao' } }),
      this.prisma.paramento.count({ where: { status: 'em_manutencao' } }),
      this.prisma.vasoSagrado.count({ where: { status: 'em_manutencao' } }),
      this.prisma.decoracao.count({ where: { status: 'em_manutencao' } }),

      this.prisma.alfaia.findMany({
        where: { etapaLavagem: 'agua3' },
        select: { id: true, nome: true },
      }),
      this.prisma.toalha.findMany({
        where: { status: 'aguardando_lavagem' },
        select: { id: true, nome: true },
      }),
    ]);

    const totalGeral =
      totalAlfaias + totalToalhas + totalParamentos +
      totalVasos + totalConsumiveis + totalDecoracao;

    const emUsoTotal =
      alfaiasEmUso + toalhasEmUso + paramentosEmUso + vasosEmUso + decoracaoEmUso;
    const emLavagemTotal =
      alfaiasEmLavagem + toalhasEmLavagem + paramentosEmLavagem + vasosEmHigienizacao;
    const emManutencaoTotal =
      toalhasManutencao + paramentosManutencao + vasosManutencao + decoracaoManutencao;

    // Alertas de consumíveis calculados dinamicamente
    const alertasConsumiveis = await this.consumivelService.getAlertas();
    const alertasConsumiveisAtivos = alertasConsumiveis.filter(a => a.severidade !== 'ok');

    const alertasRitual = [
      ...alfaiasAgua3.map(a => ({
        id: `alert-alf-${a.id}`,
        nome: a.nome,
        categoria: 'alfaias' as const,
        severidade: 'info' as const,
        titulo: `Purificação Ritual: ${a.nome}`,
        descricao: 'Aguardando a 3ª imersão de purificação ritual em água limpa antes de ir para a lavagem/passagem.',
      })),
      ...toalhasAguardandoLavagem.map(t => ({
        id: `alert-toa-${t.id}`,
        nome: t.nome,
        categoria: 'toalhas' as const,
        severidade: 'info' as const,
        titulo: `Lavagem Pendente: ${t.nome}`,
        descricao: 'Item aguardando higienização para retornar ao presbitério.',
      })),
    ];

    const alertasAtivos = [
      ...alertasConsumiveisAtivos.map(a => ({
        ...a,
        categoria: 'consumiveis' as const,
        titulo: `Estoque em atenção: ${a.nome}`,
        descricao: `Restam ${a.quantidadeAtual} ${a.unidadeMedida} (mínimo recomendado: ${a.alertaMinimo}).`,
      })),
      ...alertasRitual,
    ];

    return {
      // Totais por módulo (equivalente a summaryData.ts)
      totalAlfaias,
      totalToalhas,
      totalParamentos,
      totalVasos,
      totalConsumiveis,
      totalDecoracao,
      totalGeral,

      // Métricas transversais
      emUsoTotal,
      emLavagemTotal,
      emManutencaoTotal,
      alertasTotal: alertasAtivos.length,

      // Contagens específicas (como no frontend)
      alfaiasEmLavagemCount: alfaiasEmLavagem,
      toalhasEmUsoCount: toalhasEmUso,
      vasosEmUsoCount: vasosEmUso,
      decoracaoEmUsoCount: decoracaoEmUso,

      // Alertas com severidade calculada
      alertas: alertasAtivos,
    };
  }
}

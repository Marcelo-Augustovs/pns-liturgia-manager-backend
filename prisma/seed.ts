// prisma/seed.ts
/**
 * Seed do banco de dados — popula com os dados mock do frontend.
 * Baseado em: src/data/mockSacristiaData.ts do pnsf-liturgia-manager
 *
 * Execução: npx prisma db seed
 * (ou: node_modules/.bin/prisma db seed)
 */

import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Iniciando seed do banco de dados...\n');

  // ── Usuário Admin ──────────────────────────────────────────────────────────
  const adminPassword = await bcrypt.hash(
    process.env.ADMIN_PASSWORD || 'AdminSeguro@2026!',
    12,
  );

  const admin = await prisma.user.upsert({
    where: { email: process.env.ADMIN_EMAIL || 'admin@paroquia.org' },
    update: {},
    create: {
      name: process.env.ADMIN_NAME || 'Administrador do Sistema',
      email: process.env.ADMIN_EMAIL || 'admin@paroquia.org',
      password: adminPassword,
      role: 'ADMIN',
    },
  });
  console.log(`✅ Usuário admin: ${admin.email}`);

  // ── Alfaias ────────────────────────────────────────────────────────────────
  await prisma.alfaia.createMany({
    skipDuplicates: true,
    data: [
      { id: 'alf-001', codigo: 'ALF-001', nome: 'Sanguíneo Solene Bordado N. Sra. Fátima', tipo: 'Sanguíneo', etapaLavagem: 'agua3', localizacao: 'Sacristia - Recipiente de Purificação 3', observacao: 'Aguardando 3ª lavagem ritual antes de ir para passagem' },
      { id: 'alf-002', codigo: 'ALF-002', nome: 'Sanguíneo Diário #04', tipo: 'Sanguíneo', etapaLavagem: 'agua1', localizacao: 'Sacristia - Bacia de Purificação 1', observacao: 'Usado na Missa Matutina' },
      { id: 'alf-003', codigo: 'ALF-003', nome: 'Corporal Linho Puro com Renda Guipir', tipo: 'Corporal', etapaLavagem: 'passar', localizacao: 'Cesto de Engomagem', observacao: 'Purificado nas 3 águas. Pronto para engomar e dobrar em 9 quadrados' },
      { id: 'alf-004', codigo: 'ALF-004', nome: 'Pala Rígida de Altar com Cruz Dourada', tipo: 'Pala', etapaLavagem: 'guardada', localizacao: 'Gaveteiro A1 - Alfaias Prontas', observacao: 'Engomada e engavetada' },
      { id: 'alf-005', codigo: 'ALF-005', nome: 'Pala de Linho Fino Mariana', tipo: 'Pala', etapaLavagem: 'uso', localizacao: 'Credência do Altar-Mor', observacao: 'Preparada para a celebração das 19h' },
      { id: 'alf-006', codigo: 'ALF-006', nome: 'Manustérgio Lavabo Purificação Solene', tipo: 'Manustérgio', etapaLavagem: 'agua2', localizacao: 'Sacristia - Bacia de Purificação 2', observacao: 'Em imersão na 2ª água' },
      { id: 'alf-007', codigo: 'ALF-007', nome: 'Corporal de Uso Geral #02', tipo: 'Corporal', etapaLavagem: 'guardada', localizacao: 'Gaveteiro A1 - Alfaias Prontas', observacao: 'Impecável para missas semanais' },
      { id: 'alf-008', codigo: 'ALF-008', nome: 'Manustérgio de Linho Branco Simples', tipo: 'Manustérgio', etapaLavagem: 'guardada', localizacao: 'Gaveteiro A1 - Alfaias Prontas', observacao: 'Pronto para uso' },
    ],
  });
  console.log('✅ Alfaias: 8 itens inseridos');

  // ── Toalhas ────────────────────────────────────────────────────────────────
  await prisma.toalha.createMany({
    skipDuplicates: true,
    data: [
      { id: 'toa-001', codigo: 'TOA-001', nome: 'Toalha Principal do Altar-Mor (Linho Branco)', tipo: 'Toalhas do Altar', status: 'em_uso', corLiturgica: 'Branco', localizacao: 'Altar Principal da Matriz', observacao: 'Extendida no Altar-Mor' },
      { id: 'toa-002', codigo: 'TOA-002', nome: 'Toalha do Santíssimo Sacramento (Bordado Dourado)', tipo: 'Toalhas do Santíssimo', status: 'aguardando_lavagem', corLiturgica: 'Dourado/Branco', localizacao: 'Lavanderia Paroquial', observacao: 'Necessita lavagem especial delicada' },
      { id: 'toa-003', codigo: 'TOA-003', nome: 'Toalha de Comunhão (Pálio Procissional)', tipo: 'Toalhas da Comunhão', status: 'guardada', corLiturgica: 'Branco', localizacao: 'Armário de Têxteis B2', observacao: 'Pronta para Solenidades' },
      { id: 'toa-004', codigo: 'TOA-004', nome: 'Conopéu Solene do Sacrário (Roxo Quaresmal)', tipo: 'Pálio/Conopéu', status: 'em_uso', corLiturgica: 'Roxo', localizacao: 'Sacrário do Altar-Mor', observacao: 'Em uso durante o Tempo da Quaresma' },
      { id: 'toa-005', codigo: 'TOA-005', nome: 'Toalha Secundária do Altar Lateral de São José', tipo: 'Toalhas do Altar', status: 'passar', corLiturgica: 'Branco', localizacao: 'Mesa de Passar - Sacristia', observacao: 'Lavada, aguardando ser passada' },
    ],
  });
  console.log('✅ Toalhas: 5 itens inseridos');

  // ── Paramentos ─────────────────────────────────────────────────────────────
  await prisma.paramento.createMany({
    skipDuplicates: true,
    data: [
      { id: 'par-001', codigo: 'PAR-001', nome: 'Casula Solene Quaresmal com Galão Aveludado', tipo: 'Casula', corLiturgica: 'Roxo', status: 'em_uso', localizacao: 'Cabideiro Principal - Sacristia', observacao: 'Em uso para Celebrações Quaresmais' },
      { id: 'par-002', codigo: 'PAR-002', nome: 'Casula Festiva Mariana (Branca & Dourada)', tipo: 'Casula', corLiturgica: 'Branco', status: 'guardado', localizacao: 'Armário de Paramentos C1', observacao: 'Reservada para Festas Marianas' },
      { id: 'par-003', codigo: 'PAR-003', nome: 'Casula Rosa Laetare / Gaudete', tipo: 'Casula', corLiturgica: 'Rosa', status: 'guardado', localizacao: 'Armário de Paramentos C1', observacao: 'Para o 4º Domingo da Quaresma (Laetare)' },
      { id: 'par-004', codigo: 'PAR-004', nome: 'Véu de Cálice Verde', tipo: 'Véu de Cálice', corLiturgica: 'Verde', status: 'em_uso', localizacao: 'Credência Principal', imagem: '/images/veu-de-calice/verde.jpg', observacao: 'Acompanha o jogo litúrgico' },
      { id: 'par-005', codigo: 'PAR-005', nome: 'Alva Litúrgica de Linho com Galão de Renda', tipo: 'Alva', corLiturgica: 'Branco', status: 'em_uso', localizacao: 'Cabideiro 2 - Sacristia', observacao: 'Limpa e engomada para o Celebrante' },
      { id: 'par-006', codigo: 'PAR-006', nome: 'Estola Dupla Face (Verde / Roxo)', tipo: 'Estola', corLiturgica: 'Verde', status: 'guardado', localizacao: 'Gaveteiro C3 - Estolas', observacao: 'Excelente estado' },
      { id: 'par-007', codigo: 'PAR-007', nome: 'Capa de Asperges Solene Dourada com Capuz', tipo: 'Capa de Asperges', corLiturgica: 'Dourado', status: 'guardado', localizacao: 'Armário de Paramentos C2', observacao: 'Para procissões e bênçãos solenes' },
    ],
  });
  console.log('✅ Paramentos: 7 itens inseridos');

  // ── Vasos Sagrados ─────────────────────────────────────────────────────────
  await prisma.vasoSagrado.createMany({
    skipDuplicates: true,
    data: [
      {
        id: 'vas-001', codigo: 'VAS-001', nome: 'Cálice Solene de Prata Lapidada com Banho de Ouro', tipo: 'Cálice', material: 'Prata 925 com interior em Ouro 24k', status: 'em_uso', localizacao: 'Cofre da Sacristia - Prateleira 1',
        descricao: 'Cálice solene confeccionado em prata 925, com acabamento lapidado e banho interno em ouro 24k.',
        historia: 'Este cálice foi adquirido pela comunidade em 1987 e passou a integrar o conjunto de vasos sagrados.',
        simbolismoLiturgico: 'O cálice representa o recipiente destinado ao vinho que, pela ação litúrgica, se torna o Sangue de Cristo.',
        codigoPatrimonial: 'PAT-VAS-001/1987', dataAquisicao: '12 de março de 1987', responsavel: 'Marcelo Augusto',
      },
      { id: 'vas-002', codigo: 'VAS-002', nome: 'Patena Dourada Principal com Gravação do Cordeiro', tipo: 'Patena', material: 'Metal com banho de Ouro 24k', status: 'em_uso', localizacao: 'Cofre da Sacristia - Prateleira 1', observacao: 'Sempre purificada após as missas' },
      { id: 'vas-003', codigo: 'VAS-003', nome: 'Âmbula (Cibório) Grande para Tabernáculo (Cap. 500 hóstias)', tipo: 'Âmbula (Cibório)', material: 'Metal Prateado e Dourado', status: 'em_uso', localizacao: 'Sacrário do Altar-Mor', observacao: 'Contém Hóstias Consagradas' },
      { id: 'vas-004', codigo: 'VAS-004', nome: 'Conjunto de Galhetas de Cristal Lapidado com Bandeja', tipo: 'Galhetas', material: 'Cristal de Rocha e Prata', status: 'em_uso', localizacao: 'Credência do Altar', observacao: 'Abastecidas com Água e Vinho Canônico' },
      { id: 'vas-005', codigo: 'VAS-005', nome: 'Custódia / Ostensório Solene Sol em Ouro e Pedras', tipo: 'Custódia/Ostensório', material: 'Latão Dourado Lapidado com Zircônias', status: 'guardado', localizacao: 'Cofre Principal de Vasos Sagrados', observacao: 'Utilizado para Adoração ao Santíssimo Sacramento' },
      { id: 'vas-006', codigo: 'VAS-006', nome: 'Teca Portátil de Prata para Viático dos Enfermos', tipo: 'Teca', material: 'Prata Polida', status: 'guardado', localizacao: 'Estojo da Sacristia', observacao: 'Pronta para atendimento aos enfermos' },
    ],
  });
  console.log('✅ Vasos Sagrados: 6 itens inseridos');

  // ── Consumíveis ────────────────────────────────────────────────────────────
  await prisma.consumivel.createMany({
    skipDuplicates: true,
    data: [
      { id: 'con-001', nome: 'Hóstias / Partículas dos Fiéis', tipo: 'hostias', quantidadeAtual: 1400, unidadeMedida: 'unidades', capacidadeMaxima: 5000, taxaConsumoPorDia: 300, taxaConsumoPorCelebracao: 150, alertaMinimo: 1000, observacao: 'Consumo estimado de 300 partículas/dia em 2 missas diárias.' },
      { id: 'con-002', nome: 'Vinho Canônico Litúrgico Seco (750ml)', tipo: 'vinho', quantidadeAtual: 3, unidadeMedida: 'garrafas', capacidadeMaxima: 12, taxaConsumoPorCelebracao: 0.33, alertaMinimo: 4, observacao: 'Apenas 3 garrafas restantes em estoque!' },
      { id: 'con-003', nome: 'Incenso de Resina Litúrgica Jerusalém', tipo: 'incenso', quantidadeAtual: 450, unidadeMedida: 'gramas', capacidadeMaxima: 1000, taxaConsumoPorCelebracao: 15, alertaMinimo: 200, observacao: 'Estoque saudável para aprox. 30 celebrações solenes.' },
      { id: 'con-004', nome: 'Pastilhas de Carvão Auto-Acendível', tipo: 'carvao', quantidadeAtual: 60, unidadeMedida: 'unidades', capacidadeMaxima: 200, taxaConsumoPorCelebracao: 2, alertaMinimo: 30, observacao: 'Suficiente para ~30 incensações litúrgicas.' },
    ],
  });
  console.log('✅ Consumíveis: 4 itens inseridos');

  // ── Decorações ─────────────────────────────────────────────────────────────
  await prisma.decoracao.createMany({
    skipDuplicates: true,
    data: [
      { id: 'dec-001', codigo: 'TAP-001', nome: 'Tapete do Altar', tipo: 'Tapete', status: 'em_uso', localizacao: 'Altar', observacao: 'Tapete aveludado vermelho solene estendido no presbitério' },
      { id: 'dec-002', codigo: 'SUP-003', nome: 'Castiçal de Bronze', tipo: 'Castiçal', status: 'guardado', localizacao: 'Sacristia', observacao: 'Castiçal de bronze polido para celebrações festivas' },
      { id: 'dec-003', codigo: 'BQ-002', nome: 'Bancaquino de Oração', tipo: 'Banquinho', status: 'em_uso', localizacao: 'Lado direito da Igreja', observacao: 'Ajoelhador em madeira maciça com estofamento em veludo' },
      { id: 'dec-004', codigo: 'QD-001', nome: 'Quadro do Sagrado Coração', tipo: 'Quadro Sacro', status: 'em_manutencao', localizacao: 'Sacristia', observacao: 'Em restauro da moldura dourada' },
      { id: 'dec-005', codigo: 'IMG-001', nome: 'Imagem de Nossa Senhora', tipo: 'Imagem Sacra', status: 'em_uso', localizacao: 'Altar Lateral', observacao: 'Imagem policromada em madeira' },
      { id: 'dec-006', codigo: 'SUP-004', nome: 'Suporte para Velas', tipo: 'Suporte', status: 'em_uso', localizacao: 'Sacristia', observacao: 'Suporte em ferro trabalhado para vela pascal' },
    ],
  });
  console.log('✅ Decorações: 6 itens inseridos');

  console.log('\n🎉 Seed concluído com sucesso!');
  console.log(`📊 Total: 8 alfaias + 5 toalhas + 7 paramentos + 6 vasos + 4 consumíveis + 6 decorações = 36 itens`);
  console.log(`👤 Admin: ${admin.email}`);
}

main()
  .catch((e) => {
    console.error('❌ Erro no seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

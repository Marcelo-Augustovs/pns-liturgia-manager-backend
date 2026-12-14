// src/sacristia/sacristia.module.ts
import { Module } from '@nestjs/common';
import { AlfaiasModule } from './modules/alfaias/alfaias.module';
import { ToalhasModule } from './modules/toalhas/toalhas.module';
import { ParamentosModule } from './modules/paramentos/paramentos.module';
import { VasosModule } from './modules/vasos/vasos.module';
import { ConsumivelModule } from './modules/consumiveis/consumiveis.module';
import { DecoracaoModule } from './modules/decoracao/decoracao.module';
import { SummaryController } from './summary/summary.controller';
import { SummaryService } from './summary/summary.service';

/**
 * Módulo raiz da Sacristia — agrega todos os sub-módulos do inventário litúrgico.
 * Estrutura baseada nas categorias de SacristiaCategoria do frontend.
 *
 * O SummaryService depende do ConsumivelService.
 * Como ConsumivelModule exporta ConsumivelService, basta importar ConsumivelModule.
 */
@Module({
  imports: [
    AlfaiasModule,
    ToalhasModule,
    ParamentosModule,
    VasosModule,
    ConsumivelModule, // ConsumivelService é exportado por este módulo
    DecoracaoModule,
  ],
  controllers: [SummaryController],
  providers: [SummaryService],
})
export class SacristiaModule {}

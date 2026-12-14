// src/sacristia/modules/decoracao/decoracao.module.ts
import { Module } from '@nestjs/common';
import { DecoracaoService } from './decoracao.service';
import { DecoracaoController } from './decoracao.controller';

@Module({
  controllers: [DecoracaoController],
  providers: [DecoracaoService],
  exports: [DecoracaoService],
})
export class DecoracaoModule {}

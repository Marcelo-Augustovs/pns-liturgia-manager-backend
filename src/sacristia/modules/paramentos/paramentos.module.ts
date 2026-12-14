// src/sacristia/modules/paramentos/paramentos.module.ts
import { Module } from '@nestjs/common';
import { ParamentosService } from './paramentos.service';
import { ParamentosController } from './paramentos.controller';

@Module({
  controllers: [ParamentosController],
  providers: [ParamentosService],
  exports: [ParamentosService],
})
export class ParamentosModule {}

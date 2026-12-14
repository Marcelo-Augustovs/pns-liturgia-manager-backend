// src/sacristia/modules/vasos/vasos.module.ts
import { Module } from '@nestjs/common';
import { VasosService } from './vasos.service';
import { VasosController } from './vasos.controller';

@Module({
  controllers: [VasosController],
  providers: [VasosService],
  exports: [VasosService],
})
export class VasosModule {}

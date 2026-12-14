// src/sacristia/modules/alfaias/alfaias.module.ts
import { Module } from '@nestjs/common';
import { AlfaiasService } from './alfaias.service';
import { AlfaiasController } from './alfaias.controller';

@Module({
  controllers: [AlfaiasController],
  providers: [AlfaiasService],
  exports: [AlfaiasService],
})
export class AlfaiasModule {}

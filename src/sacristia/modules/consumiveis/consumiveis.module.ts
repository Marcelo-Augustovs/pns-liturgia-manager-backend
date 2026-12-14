// src/sacristia/modules/consumiveis/consumiveis.module.ts
import { Module } from '@nestjs/common';
import { ConsumivelService } from './consumiveis.service';
import { ConsumivelController } from './consumiveis.controller';

@Module({
  controllers: [ConsumivelController],
  providers: [ConsumivelService],
  exports: [ConsumivelService],
})
export class ConsumivelModule {}

// src/sacristia/modules/toalhas/toalhas.module.ts
import { Module } from '@nestjs/common';
import { ToalhasService } from './toalhas.service';
import { ToalhasController } from './toalhas.controller';

@Module({
  controllers: [ToalhasController],
  providers: [ToalhasService],
  exports: [ToalhasService],
})
export class ToalhasModule {}

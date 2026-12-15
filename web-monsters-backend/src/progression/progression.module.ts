import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { ProgressionEvent } from './entities/ProgressionEvent.entity.js';
import { ProgressionEventStat } from './entities/ProgressionEventStat.entity.js';
import { ProgressionRule } from './entities/ProgressionRule.entity.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      ProgressionEvent,
      ProgressionEventStat,
      ProgressionRule,
    ]),
  ],
})
export class ProgressionModule {}

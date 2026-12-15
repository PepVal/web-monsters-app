import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { BattleRule } from './entities/BattleRule.entity.js';
import { EvolutionRule } from './entities/EvolutionRule.entity.js';
import { GameConfiguration } from './entities/GameConfiguration.entity.js';
import { RewardRule } from './entities/RewardRule.entity.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      BattleRule,
      EvolutionRule,
      GameConfiguration,
      RewardRule,
    ]),
  ],
})
export class GameConfigModule {}

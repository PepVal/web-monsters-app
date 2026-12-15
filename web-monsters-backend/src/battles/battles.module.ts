import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Ability } from './entities/Ability.entity.js';
import { AbilityEffect } from './entities/AbilityEffect.entity.js';
import { Battle } from './entities/Battle.entity.js';
import { PetAbility } from './entities/PetAbility.entity.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([Ability, AbilityEffect, Battle, PetAbility]),
  ],
})
export class BattlesModule {}

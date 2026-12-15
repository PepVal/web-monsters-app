import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Attribute } from './entities/Attribute.entity.js';
import { PetEvolution } from './entities/PetEvolution.entity.js';
import { PetEvolutionRequirement } from './entities/PetEvolutionRequirement.entity.js';
import { PetEvolutionStat } from './entities/PetEvolutionStat.entity.js';
import { PetSpecies } from './entities/PetSpecies.entity.js';
import { PetStat } from './entities/PetStat.entity.js';
import { UserPet } from './entities/UserPet.entity.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Attribute,
      PetEvolution,
      PetEvolutionRequirement,
      PetEvolutionStat,
      PetSpecies,
      PetStat,
      UserPet,
    ]),
  ],
})
export class PetsModule {}

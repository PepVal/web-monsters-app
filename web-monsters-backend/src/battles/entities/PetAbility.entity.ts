import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  type Relation,
  Unique,
} from 'typeorm';

import { UserPet } from '../../pets/entities/UserPet.entity.js';
import { Ability } from './Ability.entity.js';

@Entity('pet_abilities')
@Unique(['petId', 'abilityId'])
export class PetAbility {
  @PrimaryGeneratedColumn('uuid', { name: 'id' })
  id: string;

  @Column({ name: 'unlocked_at', type: 'timestamptz', default: () => 'now()' })
  unlockedAt: Date;

  @Column({ name: 'level', type: 'int', default: 1 })
  level: number;

  @Column({ name: 'is_active', type: 'boolean', default: true })
  isActive: boolean;

  // relations
  @Column({ name: 'pet_id', type: 'uuid' })
  petId: string;

  @ManyToOne(() => UserPet, (pet) => pet.abilities, { nullable: false })
  @JoinColumn({ name: 'pet_id' })
  pet: Relation<UserPet>;

  @Column({ name: 'ability_id', type: 'uuid' })
  abilityId: string;

  @ManyToOne(() => Ability, (ability) => ability.petAbilities, {
    nullable: false,
  })
  @JoinColumn({ name: 'ability_id' })
  ability: Relation<Ability>;
}

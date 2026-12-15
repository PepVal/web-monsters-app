import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { AbilityEffect } from './AbilityEffect.entity.js';
import { PetAbility } from './PetAbility.entity.js';

@Entity('abilities')
export class Ability {
  @PrimaryGeneratedColumn('uuid', { name: 'id' })
  id: string;

  @Column({ name: 'code', type: 'varchar', length: 100, unique: true })
  code: string;

  @Column({ name: 'name', type: 'varchar', length: 150 })
  name: string;

  @Column({ name: 'description', type: 'text', nullable: true })
  description: string;

  @Column({
    name: 'energy_cost',
    type: 'decimal',
    precision: 10,
    scale: 2,
    default: 0,
  })
  energyCost: string;

  @Column({ name: 'cooldown', type: 'int', default: 0 })
  cooldown: number;

  @Column({
    name: 'base_power',
    type: 'decimal',
    precision: 10,
    scale: 2,
    default: 0,
  })
  basePower: string;

  @Column({
    name: 'accuracy',
    type: 'decimal',
    precision: 5,
    scale: 2,
    default: 100,
  })
  accuracy: string;

  @Column({ name: 'target_type', type: 'varchar', length: 30 })
  targetType: string;

  @Column({ name: 'is_active', type: 'boolean', default: true })
  isActive: boolean;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt: Date;

  // relations
  @OneToMany(() => AbilityEffect, (effect) => effect.ability)
  effects: AbilityEffect[];

  @OneToMany(() => PetAbility, (petAbility) => petAbility.ability)
  petAbilities: PetAbility[];
}

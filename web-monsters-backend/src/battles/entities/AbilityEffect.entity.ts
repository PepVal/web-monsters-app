import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  type Relation,
} from 'typeorm';

import { Ability } from './Ability.entity.js';

@Entity('ability_effects')
export class AbilityEffect {
  @PrimaryGeneratedColumn('uuid', { name: 'id' })
  id: string;

  @Column({ name: 'effect_type', type: 'varchar', length: 50 })
  effectType: string;

  @Column({ name: 'value', type: 'decimal', precision: 10, scale: 2 })
  value: string;

  @Column({ name: 'duration', type: 'int', default: 0 })
  duration: number;

  @Column({
    name: 'probability',
    type: 'decimal',
    precision: 5,
    scale: 2,
    default: 100,
  })
  probability: string;

  @Column({ name: 'stackable', type: 'boolean', default: false })
  stackable: boolean;

  @Column({ name: 'config', type: 'jsonb', nullable: true })
  config: Record<string, unknown> | null;

  // relations
  @Column({ name: 'ability_id', type: 'uuid' })
  abilityId: string;

  @ManyToOne(() => Ability, (ability) => ability.effects, { nullable: false })
  @JoinColumn({ name: 'ability_id' })
  ability: Relation<Ability>;
}

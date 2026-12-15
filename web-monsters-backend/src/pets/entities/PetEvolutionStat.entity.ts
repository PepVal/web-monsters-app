import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  type Relation,
  Unique,
} from 'typeorm';

import { Attribute } from './Attribute.entity.js';
import { PetEvolution } from './PetEvolution.entity.js';

@Entity('pet_evolution_stats')
@Unique(['evolutionId', 'attributeId'])
export class PetEvolutionStat {
  @PrimaryGeneratedColumn('uuid', { name: 'id' })
  id: string;

  @Column({
    name: 'base_value',
    type: 'decimal',
    precision: 10,
    scale: 2,
    default: 0,
  })
  baseValue: string;

  // relations
  @Column({ name: 'evolution_id', type: 'uuid' })
  evolutionId: string;

  @ManyToOne(() => PetEvolution, (evolution) => evolution.stats, {
    nullable: false,
  })
  @JoinColumn({ name: 'evolution_id' })
  evolution: Relation<PetEvolution>;

  @Column({ name: 'attribute_id', type: 'uuid' })
  attributeId: string;

  @ManyToOne(() => Attribute, (attribute) => attribute.evolutionStats, {
    nullable: false,
  })
  @JoinColumn({ name: 'attribute_id' })
  attribute: Relation<Attribute>;
}

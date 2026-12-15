import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  type Relation,
} from 'typeorm';

import { Attribute } from './Attribute.entity.js';
import { PetEvolution } from './PetEvolution.entity.js';

@Entity('pet_evolution_requirements')
export class PetEvolutionRequirement {
  @PrimaryGeneratedColumn('uuid', { name: 'id' })
  id: string;

  @Column({ name: 'min_level', type: 'int', nullable: true })
  minLevel: number;

  @Column({
    name: 'min_value',
    type: 'decimal',
    precision: 10,
    scale: 2,
    nullable: true,
  })
  minValue: string;

  // relations
  @Column({ name: 'evolution_id', type: 'uuid' })
  evolutionId: string;

  @ManyToOne(() => PetEvolution, (evolution) => evolution.requirements, {
    nullable: false,
  })
  @JoinColumn({ name: 'evolution_id' })
  evolution: Relation<PetEvolution>;

  @Column({ name: 'attribute_id', type: 'uuid', nullable: true })
  attributeId: string;

  @ManyToOne(() => Attribute, (attribute) => attribute.evolutionRequirements, {
    nullable: true,
  })
  @JoinColumn({ name: 'attribute_id' })
  attribute: Relation<Attribute> | null;
}

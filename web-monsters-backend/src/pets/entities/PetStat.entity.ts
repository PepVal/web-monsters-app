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
import { UserPet } from './UserPet.entity.js';

@Entity('pet_stats')
@Unique(['petId', 'attributeId'])
export class PetStat {
  @PrimaryGeneratedColumn('uuid', { name: 'id' })
  id: string;

  @Column({
    name: 'total_points',
    type: 'decimal',
    precision: 10,
    scale: 2,
    default: 0,
  })
  totalPoints: string;

  // relations
  @Column({ name: 'pet_id', type: 'uuid' })
  petId: string;

  @ManyToOne(() => UserPet, (pet) => pet.stats, { nullable: false })
  @JoinColumn({ name: 'pet_id' })
  pet: Relation<UserPet>;

  @Column({ name: 'attribute_id', type: 'uuid' })
  attributeId: string;

  @ManyToOne(() => Attribute, (attribute) => attribute.petStats, {
    nullable: false,
  })
  @JoinColumn({ name: 'attribute_id' })
  attribute: Relation<Attribute>;
}

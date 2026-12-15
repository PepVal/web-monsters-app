import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
  type Relation,
} from 'typeorm';

import { ActivityAttributeReward } from '../../activities/entities/ActivityAttributeReward.entity.js';
import { ProgressionEventStat } from '../../progression/entities/ProgressionEventStat.entity.js';
import { PetEvolutionRequirement } from './PetEvolutionRequirement.entity.js';
import { PetEvolutionStat } from './PetEvolutionStat.entity.js';
import { PetStat } from './PetStat.entity.js';

@Entity('attributes')
export class Attribute {
  @PrimaryGeneratedColumn('uuid', { name: 'id' })
  id: string;

  @Column({ name: 'code', type: 'varchar', length: 50, unique: true })
  code: string;

  @Column({ name: 'name', type: 'varchar', length: 100 })
  name: string;

  @Column({ name: 'description', type: 'text', nullable: true })
  description: string;

  @Column({ name: 'category', type: 'varchar', length: 50, nullable: true })
  category: string;

  @Column({ name: 'is_active', type: 'boolean', default: true })
  isActive: boolean;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamptz', nullable: true })
  updatedAt: Date | null;

  // relations
  @OneToMany(
    () => PetEvolutionRequirement,
    (requirement) => requirement.attribute,
  )
  evolutionRequirements: Relation<PetEvolutionRequirement[]>;

  @OneToMany(() => PetEvolutionStat, (stat) => stat.attribute)
  evolutionStats: Relation<PetEvolutionStat[]>;

  @OneToMany(() => PetStat, (stat) => stat.attribute)
  petStats: Relation<PetStat[]>;

  @OneToMany(() => ActivityAttributeReward, (reward) => reward.attribute)
  activityRewards: Relation<ActivityAttributeReward[]>;

  @OneToMany(() => ProgressionEventStat, (stat) => stat.attribute)
  progressionEventStats: Relation<ProgressionEventStat[]>;
}

import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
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

  // relations
  @OneToMany(
    () => PetEvolutionRequirement,
    (requirement) => requirement.attribute,
  )
  evolutionRequirements: PetEvolutionRequirement[];

  @OneToMany(() => PetEvolutionStat, (stat) => stat.attribute)
  evolutionStats: PetEvolutionStat[];

  @OneToMany(() => PetStat, (stat) => stat.attribute)
  petStats: PetStat[];

  @OneToMany(() => ActivityAttributeReward, (reward) => reward.attribute)
  activityRewards: ActivityAttributeReward[];

  @OneToMany(() => ProgressionEventStat, (stat) => stat.attribute)
  progressionEventStats: ProgressionEventStat[];
}

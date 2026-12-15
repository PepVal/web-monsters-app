import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  type Relation,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

import { User } from '../../users/entities/User.entity.js';
import { ActivityAttributeReward } from './ActivityAttributeReward.entity.js';
import { ActivityCategory } from './ActivityCategory.entity.js';
import { ActivityCompletion } from './ActivityCompletion.entity.js';
import { ActivitySchedule } from './ActivitySchedule.entity.js';
import { ActivityType } from './ActivityType.entity.js';

@Entity('activities')
export class Activity {
  @PrimaryGeneratedColumn('uuid', { name: 'id' })
  id: string;

  @Column({ name: 'source', type: 'varchar', length: 50, nullable: true })
  source: string;

  @Column({ name: 'title', type: 'varchar', length: 200 })
  title: string;

  @Column({ name: 'description', type: 'text', nullable: true })
  description: string;

  @Column({ name: 'difficulty', type: 'varchar', length: 30, nullable: true })
  difficulty: string;

  @Column({ name: 'is_active', type: 'boolean', default: true })
  isActive: boolean;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamptz' })
  updatedAt: Date | null;

  // relations
  @Column({ name: 'owner_id', type: 'int' })
  ownerId: number;

  @ManyToOne(() => User, (user) => user.activities, { nullable: false })
  @JoinColumn({ name: 'owner_id' })
  owner: Relation<User>;

  @Column({ name: 'category_id', type: 'uuid', nullable: true })
  categoryId: string;

  @ManyToOne(() => ActivityCategory, (category) => category.activities, {
    nullable: true,
  })
  @JoinColumn({ name: 'category_id' })
  category: ActivityCategory | null;

  @Column({ name: 'type_id', type: 'uuid', nullable: true })
  typeId: string;

  @ManyToOne(() => ActivityType, (type) => type.activities, { nullable: true })
  @JoinColumn({ name: 'type_id' })
  type: ActivityType | null;

  @OneToMany(() => ActivityAttributeReward, (reward) => reward.activity)
  attributeRewards: ActivityAttributeReward[];

  @OneToMany(() => ActivitySchedule, (schedule) => schedule.activity)
  schedules: ActivitySchedule[];

  @OneToMany(() => ActivityCompletion, (completion) => completion.activity)
  completions: ActivityCompletion[];
}

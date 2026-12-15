import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { QuestAssignment } from './QuestAssignment.entity.js';

@Entity('quests')
export class Quest {
  @PrimaryGeneratedColumn('uuid', { name: 'id' })
  id: string;

  @Column({ name: 'title', type: 'varchar', length: 200 })
  title: string;

  @Column({ name: 'description', type: 'text', nullable: true })
  description: string;

  @Column({ name: 'type', type: 'varchar', length: 50, nullable: true })
  type: string;

  @Column({ name: 'reward_xp', type: 'int', default: 0 })
  rewardXp: number;

  @Column({ name: 'criteria', type: 'jsonb', nullable: true })
  criteria: Record<string, unknown> | null;

  @Column({ name: 'is_active', type: 'boolean', default: true })
  isActive: boolean;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt: Date;

  // relations
  @OneToMany(() => QuestAssignment, (assignment) => assignment.quest)
  assignments: QuestAssignment[];
}

import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  type Relation,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { User } from '../../users/entities/User.entity.js';
import { Quest } from './Quest.entity.js';
import { QuestProgress } from './QuestProgress.entity.js';

@Entity('quest_assignments')
export class QuestAssignment {
  @PrimaryGeneratedColumn('uuid', { name: 'id' })
  id: string;

  @Column({ name: 'starts_at', type: 'timestamptz' })
  startsAt: Date;

  @Column({ name: 'ends_at', type: 'timestamptz', nullable: true })
  endsAt: Date | null;

  @Column({ name: 'status', type: 'varchar', length: 30, default: 'active' })
  status: string;

  @Column({ name: 'activity_snapshot', type: 'jsonb', nullable: true })
  activitySnapshot: Record<string, unknown> | null;

  @Column({ name: 'quest_snapshot', type: 'jsonb', nullable: true })
  questSnapshot: Record<string, unknown> | null;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt: Date;

  // relations
  @Column({ name: 'quest_id', type: 'uuid' })
  questId: string;

  @ManyToOne(() => Quest, (quest) => quest.assignments, { nullable: false })
  @JoinColumn({ name: 'quest_id' })
  quest: Relation<Quest>;

  @Column({ name: 'user_id', type: 'int' })
  userId: number;

  @ManyToOne(() => User, (user) => user.questAssignments, { nullable: false })
  @JoinColumn({ name: 'user_id' })
  user: Relation<User>;

  @OneToMany(() => QuestProgress, (progress) => progress.assignment)
  progress: QuestProgress[];
}

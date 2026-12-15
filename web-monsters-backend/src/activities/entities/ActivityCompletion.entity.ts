import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  type Relation,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { ProgressionEvent } from '../../progression/entities/ProgressionEvent.entity.js';
import { User } from '../../users/entities/User.entity.js';
import { Activity } from './Activity.entity.js';
import { ActivityEvidence } from './ActivityEvidence.entity.js';
import { ActivityRewardSnapshot } from './ActivityRewardSnapshot.entity.js';

@Entity('activity_completions')
export class ActivityCompletion {
  @PrimaryGeneratedColumn('uuid', { name: 'id' })
  id: string;

  @Column({ name: 'status', type: 'varchar', length: 30, default: 'pending' })
  status: string;

  @Column({ name: 'started_at', type: 'timestamptz', nullable: true })
  startedAt: Date | null;

  @Column({ name: 'completed_at', type: 'timestamptz', nullable: true })
  completedAt: Date | null;

  @Column({ name: 'reviewed_at', type: 'timestamptz', nullable: true })
  reviewedAt: Date | null;

  @Column({ name: 'rejection_reason', type: 'text', nullable: true })
  rejectionReason: string;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt: Date;

  // relations
  @Column({ name: 'activity_id', type: 'uuid' })
  activityId: string;

  @ManyToOne(() => Activity, (activity) => activity.completions, {
    nullable: false,
  })
  @JoinColumn({ name: 'activity_id' })
  activity: Relation<Activity>;

  @Column({ name: 'user_id', type: 'int' })
  userId: number;

  @ManyToOne(() => User, (user) => user.activityCompletions, {
    nullable: false,
  })
  @JoinColumn({ name: 'user_id' })
  user: Relation<User>;

  @Column({ name: 'reviewed_by', type: 'int', nullable: true })
  reviewedBy: number;

  @ManyToOne(() => User, (user) => user.reviewedActivityCompletions, {
    nullable: true,
  })
  @JoinColumn({ name: 'reviewed_by' })
  reviewer: User | null;

  @OneToMany(() => ActivityEvidence, (evidence) => evidence.completion)
  evidences: ActivityEvidence[];

  @OneToOne(() => ActivityRewardSnapshot, (snapshot) => snapshot.completion)
  rewardSnapshot: ActivityRewardSnapshot | null;

  @OneToMany(() => ProgressionEvent, (event) => event.completion)
  progressionEvents: ProgressionEvent[];
}

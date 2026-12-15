import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
  type Relation,
} from 'typeorm';

import { ActivityCompletion } from './ActivityCompletion.entity.js';

@Entity('activity_reward_snapshots')
export class ActivityRewardSnapshot {
  @PrimaryGeneratedColumn('uuid', { name: 'id' })
  id: string;

  @Column({ name: 'rewards_snapshot', type: 'jsonb' })
  rewardsSnapshot: Record<string, unknown>;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt: Date;

  // relations
  @Column({ name: 'completion_id', type: 'uuid' })
  completionId: string;

  @OneToOne(
    () => ActivityCompletion,
    (completion) => completion.rewardSnapshot,
    {
      nullable: false,
    },
  )
  @JoinColumn({ name: 'completion_id' })
  completion: Relation<ActivityCompletion>;
}

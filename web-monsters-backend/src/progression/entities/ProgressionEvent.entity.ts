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

import { ActivityCompletion } from '../../activities/entities/ActivityCompletion.entity.js';
import { UserPet } from '../../pets/entities/UserPet.entity.js';
import { ProgressionEventStat } from './ProgressionEventStat.entity.js';

@Entity('progression_events')
export class ProgressionEvent {
  @PrimaryGeneratedColumn('uuid', { name: 'id' })
  id: string;

  @Column({ name: 'event_type', type: 'varchar', length: 50 })
  eventType: string;

  @Column({ name: 'source_type', type: 'varchar', length: 50, nullable: true })
  sourceType: string;

  @Column({ name: 'source_id', type: 'uuid', nullable: true })
  sourceId: string;

  @Column({ name: 'xp_delta', type: 'bigint', default: 0 })
  xpDelta: string;

  @Column({ name: 'metadata', type: 'jsonb', nullable: true })
  metadata: Record<string, unknown> | null;

  @Column({
    name: 'idempotency_key',
    type: 'varchar',
    length: 150,
    unique: true,
    nullable: true,
  })
  idempotencyKey: string;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt: Date;

  // relations
  @Column({ name: 'pet_id', type: 'uuid' })
  petId: string;

  @ManyToOne(() => UserPet, (pet) => pet.progressionEvents, { nullable: false })
  @JoinColumn({ name: 'pet_id' })
  pet: Relation<UserPet>;

  @Column({ name: 'completion_id', type: 'uuid', nullable: true })
  completionId: string;

  @ManyToOne(
    () => ActivityCompletion,
    (completion) => completion.progressionEvents,
    { nullable: true },
  )
  @JoinColumn({ name: 'completion_id' })
  completion: ActivityCompletion | null;

  @OneToMany(() => ProgressionEventStat, (stat) => stat.event)
  stats: ProgressionEventStat[];
}

import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  type Relation,
  PrimaryGeneratedColumn,
} from 'typeorm';

import { Activity } from './Activity.entity.js';
import { ActivityScheduleException } from './ActivityScheduleException.entity.js';

@Entity('activity_schedules')
export class ActivitySchedule {
  @PrimaryGeneratedColumn('uuid', { name: 'id' })
  id: string;

  @Column({ name: 'frequency', type: 'varchar', length: 30 })
  frequency: string;

  @Column({ name: 'schedule_config', type: 'jsonb' })
  scheduleConfig: Record<string, unknown>;

  @Column({ name: 'starts_at', type: 'timestamptz', nullable: true })
  startsAt: Date | null;

  @Column({ name: 'ends_at', type: 'timestamptz', nullable: true })
  endsAt: Date | null;

  @Column({ name: 'is_active', type: 'boolean', default: true })
  isActive: boolean;

  // relations
  @Column({ name: 'activity_id', type: 'uuid' })
  activityId: string;

  @ManyToOne(() => Activity, (activity) => activity.schedules, {
    nullable: false,
  })
  @JoinColumn({ name: 'activity_id' })
  activity: Relation<Activity>;

  @OneToMany(() => ActivityScheduleException, (exception) => exception.schedule)
  exceptions: ActivityScheduleException[];
}

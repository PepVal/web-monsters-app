import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  type Relation,
  Unique,
} from 'typeorm';

import { ActivitySchedule } from './ActivitySchedule.entity.js';

@Entity('activity_schedule_exceptions')
@Unique(['scheduleId', 'exceptionDate'])
export class ActivityScheduleException {
  @PrimaryGeneratedColumn('uuid', { name: 'id' })
  id: string;

  @Column({ name: 'exception_date', type: 'date' })
  exceptionDate: string;

  @Column({ name: 'exception_type', type: 'varchar', length: 30 })
  exceptionType: string;

  @Column({ name: 'reason', type: 'text', nullable: true })
  reason: string;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt: Date;

  // relations
  @Column({ name: 'schedule_id', type: 'uuid' })
  scheduleId: string;

  @ManyToOne(() => ActivitySchedule, (schedule) => schedule.exceptions, {
    nullable: false,
  })
  @JoinColumn({ name: 'schedule_id' })
  schedule: Relation<ActivitySchedule>;
}

import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  type Relation,
  UpdateDateColumn,
} from 'typeorm';

import { QuestAssignment } from './QuestAssignment.entity.js';

@Entity('quest_progress')
export class QuestProgress {
  @PrimaryGeneratedColumn('uuid', { name: 'id' })
  id: string;

  @Column({
    name: 'current_value',
    type: 'decimal',
    precision: 10,
    scale: 2,
    default: 0,
  })
  currentValue: string;

  @Column({ name: 'target_value', type: 'decimal', precision: 10, scale: 2 })
  targetValue: string;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamptz' })
  updatedAt: Date;

  // relations
  @Column({ name: 'assignment_id', type: 'uuid' })
  assignmentId: string;

  @ManyToOne(() => QuestAssignment, (assignment) => assignment.progress, {
    nullable: false,
  })
  @JoinColumn({ name: 'assignment_id' })
  assignment: Relation<QuestAssignment>;
}

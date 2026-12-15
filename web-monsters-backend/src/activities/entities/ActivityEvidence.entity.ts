import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  type Relation,
} from 'typeorm';

import { ActivityCompletion } from './ActivityCompletion.entity.js';

@Entity('activity_evidences')
export class ActivityEvidence {
  @PrimaryGeneratedColumn('uuid', { name: 'id' })
  id: string;

  @Column({ name: 'file_path', type: 'varchar', length: 500 })
  filePath: string;

  @Column({ name: 'mime_type', type: 'varchar', length: 100, nullable: true })
  mimeType: string;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt: Date;

  // relations
  @Column({ name: 'completion_id', type: 'uuid' })
  completionId: string;

  @ManyToOne(() => ActivityCompletion, (completion) => completion.evidences, {
    nullable: false,
  })
  @JoinColumn({ name: 'completion_id' })
  completion: Relation<ActivityCompletion>;
}

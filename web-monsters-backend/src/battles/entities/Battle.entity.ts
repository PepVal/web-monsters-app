import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity('battles')
export class Battle {
  @PrimaryGeneratedColumn('uuid', { name: 'id' })
  id: string;

  @Column({ name: 'battle_type', type: 'varchar', length: 50 })
  battleType: string;

  @Column({
    name: 'status',
    type: 'varchar',
    length: 30,
    default: 'completed',
  })
  status: string;

  @Column({ name: 'participants_snapshot', type: 'jsonb' })
  participantsSnapshot: Record<string, unknown>;

  @Column({ name: 'battle_log', type: 'jsonb' })
  battleLog: Record<string, unknown>;

  @Column({ name: 'result', type: 'jsonb', nullable: true })
  result: Record<string, unknown> | null;

  @Column({ name: 'rules_snapshot', type: 'jsonb', nullable: true })
  rulesSnapshot: Record<string, unknown> | null;

  @Column({ name: 'started_at', type: 'timestamptz', nullable: true })
  startedAt: Date | null;

  @Column({ name: 'completed_at', type: 'timestamptz', nullable: true })
  completedAt: Date | null;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt: Date;
}

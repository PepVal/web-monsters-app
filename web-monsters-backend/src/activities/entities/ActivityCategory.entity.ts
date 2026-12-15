import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';

import { Activity } from './Activity.entity.js';

@Entity('activity_categories')
export class ActivityCategory {
  @PrimaryGeneratedColumn('uuid', { name: 'id' })
  id: string;

  @Column({ name: 'name', type: 'varchar', length: 100 })
  name: string;

  @Column({ name: 'description', type: 'text', nullable: true })
  description: string;

  @Column({ name: 'is_active', type: 'boolean', default: true })
  isActive: boolean;

  // relations
  @OneToMany(() => Activity, (activity) => activity.category)
  activities: Activity[];
}

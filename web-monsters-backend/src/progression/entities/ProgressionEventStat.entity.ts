import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  type Relation,
} from 'typeorm';

import { Attribute } from '../../pets/entities/Attribute.entity.js';
import { ProgressionEvent } from './ProgressionEvent.entity.js';

@Entity('progression_event_stats')
export class ProgressionEventStat {
  @PrimaryGeneratedColumn('uuid', { name: 'id' })
  id: string;

  @Column({ name: 'points_delta', type: 'decimal', precision: 10, scale: 2 })
  pointsDelta: string;

  // relations
  @Column({ name: 'event_id', type: 'uuid' })
  eventId: string;

  @ManyToOne(() => ProgressionEvent, (event) => event.stats, {
    nullable: false,
  })
  @JoinColumn({ name: 'event_id' })
  event: Relation<ProgressionEvent>;

  @Column({ name: 'attribute_id', type: 'uuid' })
  attributeId: string;

  @ManyToOne(() => Attribute, (attribute) => attribute.progressionEventStats, {
    nullable: false,
  })
  @JoinColumn({ name: 'attribute_id' })
  attribute: Relation<Attribute>;
}

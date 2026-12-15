import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  type Relation,
  Unique,
} from 'typeorm';

import { Attribute } from '../../pets/entities/Attribute.entity.js';
import { Activity } from './Activity.entity.js';

@Entity('activity_attribute_rewards')
@Unique(['activityId', 'attributeId'])
export class ActivityAttributeReward {
  @PrimaryGeneratedColumn('uuid', { name: 'id' })
  id: string;

  @Column({ name: 'points', type: 'decimal', precision: 10, scale: 2 })
  points: string;

  @Column({
    name: 'multiplier',
    type: 'decimal',
    precision: 5,
    scale: 2,
    default: 1,
  })
  multiplier: string;

  // relations
  @Column({ name: 'activity_id', type: 'uuid' })
  activityId: string;

  @ManyToOne(() => Activity, (activity) => activity.attributeRewards, {
    nullable: false,
  })
  @JoinColumn({ name: 'activity_id' })
  activity: Relation<Activity>;

  @Column({ name: 'attribute_id', type: 'uuid' })
  attributeId: string;

  @ManyToOne(() => Attribute, (attribute) => attribute.activityRewards, {
    nullable: false,
  })
  @JoinColumn({ name: 'attribute_id' })
  attribute: Relation<Attribute>;
}

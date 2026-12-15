import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  type Relation,
  Unique,
} from 'typeorm';

import { User } from '../../users/entities/User.entity.js';
import { Achievement } from './Achievement.entity.js';

@Entity('user_achievements')
@Unique(['userId', 'achievementId'])
export class UserAchievement {
  @PrimaryGeneratedColumn('uuid', { name: 'id' })
  id: string;

  @Column({ name: 'unlocked_at', type: 'timestamptz', default: () => 'now()' })
  unlockedAt: Date;

  // relations
  @Column({ name: 'user_id', type: 'int' })
  userId: number;

  @ManyToOne(() => User, (user) => user.userAchievements, { nullable: false })
  @JoinColumn({ name: 'user_id' })
  user: Relation<User>;

  @Column({ name: 'achievement_id', type: 'uuid' })
  achievementId: string;

  @ManyToOne(() => Achievement, (achievement) => achievement.userAchievements, {
    nullable: false,
  })
  @JoinColumn({ name: 'achievement_id' })
  achievement: Relation<Achievement>;
}

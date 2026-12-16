import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  type Relation,
  UpdateDateColumn,
} from 'typeorm';

import { UserAchievement } from '../../achievements/entities/UserAchievement.entity.js';
import { Activity } from '../../activities/entities/Activity.entity.js';
import { ActivityCompletion } from '../../activities/entities/ActivityCompletion.entity.js';
import { UserPet } from '../../pets/entities/UserPet.entity.js';
import { QuestAssignment } from '../../quests/entities/QuestAssignment.entity.js';
import { UserRole } from '../../auth/entities/UserRole.entity.js';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('increment', { name: 'id', type: 'int' })
  id: number;

  @Column({ name: 'clerk_id', type: 'text', unique: true })
  clerkId: string;

  @Column({ name: 'email', type: 'varchar', length: 255, unique: true })
  email: string;

  @Column({ name: 'banned', type: 'boolean', default: false })
  banned: boolean;

  @Column({ name: 'first_name', type: 'text', nullable: true })
  firstName: string;

  @Column({ name: 'last_name', type: 'text', nullable: true })
  lastName: string;

  @Column({ name: 'avatar', type: 'text', nullable: true })
  avatar: string;

  @Column({ name: 'timezone', type: 'varchar', length: 100, default: 'UTC' })
  timezone: string;

  @Column({ name: 'status', type: 'varchar', length: 30, default: 'active' })
  status: string;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamptz' })
  updatedAt: Date | null;

  // relations
  @OneToMany(() => UserPet, (userPet) => userPet.user)
  pets: Relation<UserPet[]>;

  @OneToMany(() => Activity, (activity) => activity.owner)
  activities: Relation<Activity[]>;

  @OneToMany(() => ActivityCompletion, (completion) => completion.user)
  activityCompletions: Relation<ActivityCompletion[]>;

  @OneToMany(() => ActivityCompletion, (completion) => completion.reviewer)
  reviewedActivityCompletions: Relation<ActivityCompletion[]>;

  @OneToMany(() => QuestAssignment, (assignment) => assignment.user)
  questAssignments: Relation<QuestAssignment[]>;

  @OneToMany(() => UserAchievement, (userAchievement) => userAchievement.user)
  userAchievements: Relation<UserAchievement[]>;

  @OneToMany(() => UserRole, (userRole) => userRole.user)
  userRoles: Relation<UserRole[]>;
}

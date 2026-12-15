import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Activity } from './entities/Activity.entity.js';
import { ActivityAttributeReward } from './entities/ActivityAttributeReward.entity.js';
import { ActivityCategory } from './entities/ActivityCategory.entity.js';
import { ActivityCompletion } from './entities/ActivityCompletion.entity.js';
import { ActivityEvidence } from './entities/ActivityEvidence.entity.js';
import { ActivityRewardSnapshot } from './entities/ActivityRewardSnapshot.entity.js';
import { ActivitySchedule } from './entities/ActivitySchedule.entity.js';
import { ActivityScheduleException } from './entities/ActivityScheduleException.entity.js';
import { ActivityType } from './entities/ActivityType.entity.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Activity,
      ActivityAttributeReward,
      ActivityCategory,
      ActivityCompletion,
      ActivityEvidence,
      ActivityRewardSnapshot,
      ActivitySchedule,
      ActivityScheduleException,
      ActivityType,
    ]),
  ],
})
export class ActivitiesModule {}

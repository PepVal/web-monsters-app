import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Achievement } from './entities/Achievement.entity.js';
import { UserAchievement } from './entities/UserAchievement.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Achievement, UserAchievement])],
})
export class AchievementsModule {}

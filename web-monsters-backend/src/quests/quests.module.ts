import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Quest } from './entities/Quest.entity.js';
import { QuestAssignment } from './entities/QuestAssignment.entity.js';
import { QuestProgress } from './entities/QuestProgress.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Quest, QuestAssignment, QuestProgress])],
})
export class QuestsModule {}

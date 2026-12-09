import { Screen, ScreenHeader } from '@/components/common/Panel';
import { QuestBoard } from '@/components/quests/QuestBoard';

export default function TasksScreen() {
  return (
    <Screen>
      <ScreenHeader
        title="Today’s list"
        description="Finish it to keep the streak."
      />
      <QuestBoard />
    </Screen>
  );
}

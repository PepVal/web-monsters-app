import { Screen, ScreenHeader } from '@/components/common/Panel';
import { SettingsForm } from '@/components/settings/SettingsForm';

export default function SettingsScreen() {
  return (
    <Screen>
      <ScreenHeader
        title="Camp preferences"
        description="Profile, and the cues you want."
      />
      <SettingsForm />
    </Screen>
  );
}

import { Clock } from 'lucide-react';

import { logEntries } from '@/components/companion/data';
import { Panel, Screen, ScreenHeader } from '@/components/common/Panel';

export default function HistoryScreen() {
  return (
    <Screen>
      <ScreenHeader
        title="Around camp"
        description="The latest from Bicho and the arena."
      />
      <Panel>
        <ul className="divide-y">
          {logEntries.map((entry) => (
            <li key={entry.title} className="flex items-center gap-3 py-3">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                <Clock className="size-4" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-medium">{entry.title}</span>
                <span className="block text-xs text-muted-foreground">
                  {entry.detail}
                </span>
              </span>
              <span className="text-xs text-muted-foreground">{entry.when}</span>
            </li>
          ))}
        </ul>
      </Panel>
    </Screen>
  );
}

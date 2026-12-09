import { SparCard } from '@/components/arena/SparCard';
import { arenaRecord, logEntries } from '@/components/companion/data';
import { Panel, Screen, ScreenHeader } from '@/components/common/Panel';

const arenaLog = logEntries.filter((entry) => entry.detail === 'Arena');

export default function ArenaScreen() {
  return (
    <Screen>
      <ScreenHeader
        title="Today’s spar"
        description="One match is open."
      />
      <div className="grid items-start gap-4 lg:grid-cols-5">
        <Panel className="lg:col-span-3">
          <h3 className="text-sm font-semibold">Today’s spar</h3>
          <div className="mt-4">
            <SparCard />
          </div>
        </Panel>
        <Panel className="lg:col-span-2">
          <h3 className="text-sm font-semibold">Record</h3>
          <dl className="mt-3 divide-y text-sm">
            <div className="flex items-center justify-between gap-3 py-3">
              <dt className="text-muted-foreground">Wins</dt>
              <dd className="font-medium tabular-nums">{arenaRecord.wins}</dd>
            </div>
            <div className="flex items-center justify-between gap-3 py-3">
              <dt className="text-muted-foreground">Losses</dt>
              <dd className="font-medium tabular-nums">{arenaRecord.losses}</dd>
            </div>
            <div className="flex items-center justify-between gap-3 py-3">
              <dt className="text-muted-foreground">Last match</dt>
              <dd className="font-medium">Won, 2h ago</dd>
            </div>
          </dl>
        </Panel>
      </div>
      <Panel>
        <h3 className="text-sm font-semibold">Recent matches</h3>
        <ul className="mt-3 divide-y text-sm">
          {arenaLog.map((entry) => (
            <li key={entry.title} className="flex items-center justify-between gap-3 py-3">
              <span>
                <span className="block font-medium">{entry.title}</span>
                <span className="block text-xs text-muted-foreground">
                  vs {arenaRecord.rival}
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

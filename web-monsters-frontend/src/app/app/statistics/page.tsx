import {
  companion,
  companionStats,
  weekActivity,
} from '@/components/app/home/data';
import StatList from '@/components/app/home/StatList';
import { Panel, Screen, ScreenHeader } from '@/components/common/Panel';

const highlights = [
  { label: 'Streak', value: `${companion.streak} days` },
  { label: 'Quests done', value: '4' },
  { label: 'Spars won', value: '6' },
  { label: 'Bond', value: '64' },
];

const peak = Math.max(...weekActivity.map((day) => day.value));

export default function StatisticsScreen() {
  return (
    <Screen>
      <ScreenHeader title="This week" description="How camp has been going." />
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {highlights.map((item) => (
          <Panel key={item.label}>
            <p className="text-xs text-muted-foreground">{item.label}</p>
            <p className="mt-1 text-lg font-semibold tabular-nums">
              {item.value}
            </p>
          </Panel>
        ))}
      </div>
      <div className="grid items-start gap-4 lg:grid-cols-5">
        <Panel className="lg:col-span-3">
          <h3 className="text-sm font-semibold">This week</h3>
          <ul className="mt-4 flex h-36 items-end gap-2">
            {weekActivity.map((day) => (
              <li
                key={day.day}
                className="flex h-full flex-1 flex-col justify-end gap-2"
              >
                <div className="flex flex-1 items-end rounded-md bg-muted">
                  <div
                    className="w-full rounded-md bg-primary"
                    style={{ height: `${(day.value / peak) * 100}%` }}
                  />
                </div>
                <span className="text-center text-xs text-muted-foreground">
                  {day.day}
                </span>
              </li>
            ))}
          </ul>
        </Panel>
        <Panel className="lg:col-span-2">
          <h3 className="text-sm font-semibold">{companion.name}</h3>
          <div className="mt-4">
            <StatList stats={companionStats} />
          </div>
        </Panel>
      </div>
    </Screen>
  );
}

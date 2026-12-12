import { CompanionMark } from '@/components/app/home/CompanionMark';
import { companion, companionStats } from '@/components/app/home/data';
import StatList from '@/components/app/home/StatList';
import { Panel, Screen, ScreenHeader } from '@/components/common/Panel';

const care = [
  { label: 'Breakfast', detail: 'Still waiting' },
  { label: 'Energy', detail: 'A short rest would help' },
  { label: 'Mood', detail: 'Bright and curious' },
];

const traits = ['Curious', 'Steady', 'Bright'];

export default function MyPetScreen() {
  return (
    <Screen>
      <ScreenHeader
        title={companion.name}
        description={`Level ${companion.level} camp companion.`}
      />
      <div className="grid items-start gap-4 lg:grid-cols-5">
        <Panel className="flex flex-col gap-4 lg:col-span-3">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-sm text-muted-foreground">Companion</p>
              <h3 className="text-lg font-semibold">{companion.name}</h3>
            </div>
            <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
              Lv. {companion.level}
            </span>
          </div>
          <div className="flex items-center justify-center rounded-lg bg-muted/70 py-6">
            <CompanionMark className="h-44 sm:h-52" />
          </div>
        </Panel>
        <Panel className="lg:col-span-2">
          <h3 className="text-sm font-semibold">Stats</h3>
          <div className="mt-4">
            <StatList stats={companionStats} />
          </div>
        </Panel>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <Panel>
          <h3 className="text-sm font-semibold">Care</h3>
          <ul className="mt-3 divide-y text-sm">
            {care.map((item) => (
              <li
                key={item.label}
                className="flex items-center justify-between gap-3 py-3"
              >
                <span className="font-medium">{item.label}</span>
                <span className="text-muted-foreground">{item.detail}</span>
              </li>
            ))}
          </ul>
        </Panel>
        <Panel>
          <h3 className="text-sm font-semibold">Traits</h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {traits.map((trait) => (
              <li
                key={trait}
                className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary"
              >
                {trait}
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </Screen>
  );
}

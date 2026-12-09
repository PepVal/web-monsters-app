import type { CompanionStat } from './data';

export function StatList({ stats }: { stats: CompanionStat[] }) {
  return (
    <ul className="flex flex-col gap-4">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <li key={stat.label}>
            <div className="mb-1.5 flex items-center justify-between gap-3 text-sm">
              <span className="flex items-center gap-2 text-muted-foreground">
                <Icon className="size-4" />
                {stat.label}
              </span>
              <span className="font-medium tabular-nums">{stat.value}</span>
            </div>
            <div
              className="h-1.5 overflow-hidden rounded-full bg-muted"
              role="meter"
              aria-label={stat.label}
              aria-valuenow={stat.value}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className="h-full rounded-full bg-primary"
                style={{ width: `${stat.value}%` }}
              />
            </div>
          </li>
        );
      })}
    </ul>
  );
}

import { Progress } from '@/components/ui/progress';
import type { CompanionStat } from './data';
import { cn } from '@/lib/utils';

const StatList = ({ stats }: { stats: CompanionStat[] }) => {
  return (
    <ul className="flex flex-col gap-4">
      {stats.map((stat) => (
        <StatItem key={stat.label} stat={stat} />
      ))}
    </ul>
  );
};

export const StatItem = ({ stat }: { stat: CompanionStat }) => {
  const Icon = stat.icon;

  return (
    <li>
      <div className="mb-1.5 flex items-center justify-between gap-3">
        <span className="flex items-center gap-2 text-muted-foreground">
          <Icon className={cn('size-4', stat.color)} />
          {stat.label}
        </span>
        <span className="text-mono-md">{stat.value}</span>
      </div>
      <Progress
        value={stat.value}
        trackClassName="h-2"
        indicatorClassName={stat.indicatorColor}
        className="w-full"
      />
    </li>
  );
};

export default StatList;

import { cn } from '@/lib/utils';
import { TLogEntry } from './data';

interface IHistoryItemProps {
  item: TLogEntry;
  isFirst: boolean;
  isLast: boolean;
}

const HistoryItem = ({ item, isFirst, isLast }: IHistoryItemProps) => {
  const Icon = item.icon;

  return (
    <li
      className={cn(
        'w-full flex flex-row items-center justify-between',
        isFirst && 'pb-3 border-b',
        !isFirst && !isLast && 'py-3 border-b',
        isLast && 'pt-3',
      )}
    >
      <div className="flex flex-row items-center gap-3">
        <span
          className={cn(
            'flex size-9 shrink-0 items-center justify-center rounded-full bg-muted border border-border',
          )}
        >
          <Icon className="size-4" strokeWidth={2} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-title-md">{item.title}</p>
          <p className="text-body-sm text-muted-foreground">{item.detail}</p>
        </div>
      </div>
      <p className="text-mono-md font-semibold text-muted-foreground">
        {item.when}
      </p>
    </li>
  );
};

export default HistoryItem;

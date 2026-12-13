import { Check, Swords, Utensils } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { TQuest } from '../data';

interface ITaskItemProps {
  item: TQuest;
  done: boolean;
}

const TaskItem = ({ item, done }: ITaskItemProps) => {
  const icon = done ? (
    <Check className="size-4" strokeWidth={2} />
  ) : item.type === 'food' ? (
    <Utensils className="size-4 text-red-400" strokeWidth={2} />
  ) : (
    <Swords className="size-4 text-primary" strokeWidth={2} />
  );

  return (
    <li>
      <Card className={cn(done ? 'bg-muted border-b border' : '')}>
        <CardContent
          className={cn('w-full flex flex-row items-center justify-between')}
        >
          <div className="flex flex-row items-center gap-3">
            <span
              className={cn(
                'flex size-8 shrink-0 items-center justify-center rounded-lg border border-border',
                done ? 'bg-primary text-white border-primary' : 'bg-muted',
              )}
            >
              {icon}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-title-md">{item.title}</p>
              <p className="text-body-sm text-muted-foreground">
                {item.detail}
              </p>
            </div>
          </div>
          {done && (
            <Badge
              variant="outline"
              className="text-primary bg-primary/10 border-primary/30 border"
            >
              Done
            </Badge>
          )}
          {!done && <p className="text-label-md text-secondary">Up next</p>}
        </CardContent>
      </Card>
    </li>
  );
};

export default TaskItem;

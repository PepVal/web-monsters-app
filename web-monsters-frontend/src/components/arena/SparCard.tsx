import Link from 'next/link';
import { Swords } from 'lucide-react';

import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

import { arenaRecord, companion } from '../companion/data';

export function SparCard() {
  return (
    <div className="flex flex-col gap-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-lg bg-muted/70 px-3 py-3">
          <p className="text-xs text-muted-foreground">You</p>
          <p className="mt-1 text-sm font-medium">
            {companion.name}, Lv. {companion.level}
          </p>
        </div>
        <div className="rounded-lg bg-muted/70 px-3 py-3">
          <p className="text-xs text-muted-foreground">Rival</p>
          <p className="mt-1 text-sm font-medium">
            {arenaRecord.rival}, Lv. {arenaRecord.rivalLevel}
          </p>
        </div>
      </div>
      <p className="text-sm text-muted-foreground">
        Choose both types on the fight floor.
      </p>
      <Link
        href="/app/arena/fight"
        className={cn(buttonVariants({ size: 'lg' }), 'w-full sm:w-auto')}
      >
        <Swords />
        Enter the fight
      </Link>
    </div>
  );
}

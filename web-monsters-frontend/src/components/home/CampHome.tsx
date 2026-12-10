import Link from 'next/link';
import { Check, Clock, Swords } from 'lucide-react';

import { CompanionMark } from '@/components/companion/CompanionMark';
import { companion, companionStats, logEntries, quests } from '@/components/companion/data';
import { StatList } from '@/components/companion/StatList';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const today = quests.filter((quest) => quest.group === 'Today');
const recent = logEntries.slice(0, 3);

function CampHome() {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-5">
      <header>
        <h2 className="text-xl font-semibold tracking-tight">Hello, explorer</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {companion.name} is at camp. Day {companion.streak} of the streak.
        </p>
      </header>

      <div className="grid items-start gap-4 lg:grid-cols-5">
        <section className="flex flex-col gap-4 rounded-xl border bg-card p-4 text-card-foreground shadow-xs sm:p-5 lg:col-span-3">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-sm text-muted-foreground">Companion</p>
              <h3 className="text-lg font-semibold">{companion.name}</h3>
            </div>
            <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
              Lv. {companion.level}
            </span>
          </div>
          <div className="flex flex-1 items-center justify-center rounded-lg bg-muted/70 py-4">
            <CompanionMark />
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-muted-foreground">Ready for a match.</p>
            <Link
              href="/app/arena/fight"
              className={cn(buttonVariants({ size: 'lg' }), 'w-full sm:w-auto')}
            >
              <Swords />
              Fight
            </Link>
          </div>
        </section>

        <section className="rounded-xl border bg-card p-4 text-card-foreground shadow-xs sm:p-5 lg:col-span-2">
          <h3 className="text-sm font-semibold">Stats</h3>
          <div className="mt-4">
            <StatList stats={companionStats} />
          </div>
          <Link
            href="/app/my-pet"
            className={cn(
              buttonVariants({ variant: 'outline', size: 'sm' }),
              'mt-5 w-full',
            )}
          >
            View pet
          </Link>
        </section>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <section className="rounded-xl border bg-card p-4 text-card-foreground shadow-xs sm:p-5">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-sm font-semibold">Today</h3>
            <Link
              href="/app/tasks"
              className="text-xs font-medium text-primary hover:underline"
            >
              All tasks
            </Link>
          </div>
          <ul className="mt-3 divide-y">
            {today.map((item) => {
              const done = item.done;

              return (
                <li key={item.title} className="flex items-center gap-3 py-3">
                  <span
                    className={cn(
                      'flex size-8 shrink-0 items-center justify-center rounded-lg',
                      done
                        ? 'bg-primary/10 text-primary'
                        : 'bg-muted text-muted-foreground',
                    )}
                  >
                    {done ? (
                      <Check className="size-4" />
                    ) : (
                      <Clock className="size-4" />
                    )}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium">{item.title}</p>
                    <p className="text-xs text-muted-foreground">{item.detail}</p>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {done ? 'Done' : 'Up next'}
                  </span>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="rounded-xl border bg-card p-4 text-card-foreground shadow-xs sm:p-5">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-sm font-semibold">Recent</h3>
            <Link
              href="/app/history"
              className="text-xs font-medium text-primary hover:underline"
            >
              History
            </Link>
          </div>
          <ul className="mt-3 divide-y">
            {recent.map((item) => (
              <li key={item.title} className="flex items-center gap-3 py-3">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                  <Clock className="size-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium">{item.title}</p>
                  <p className="text-xs text-muted-foreground">{item.detail}</p>
                </div>
                <span className="text-xs text-muted-foreground">{item.when}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}

export default CampHome;

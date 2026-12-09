'use client';

import { Check, Clock } from 'lucide-react';
import { useState } from 'react';

import { cn } from '@/lib/utils';

import { quests, type Quest } from '../companion/data';

const groups = ['Today', 'Later'] as const;

export function QuestBoard() {
  const [items, setItems] = useState<Quest[]>(quests);

  function toggle(id: string) {
    setItems((current) =>
      current.map((item) =>
        item.id === id ? { ...item, done: !item.done } : item,
      ),
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {groups.map((group) => (
        <section
          key={group}
          className="rounded-xl border bg-card p-4 text-card-foreground shadow-xs sm:p-5"
        >
          <h3 className="text-sm font-semibold">{group}</h3>
          <ul className="mt-1 divide-y">
            {items
              .filter((item) => item.group === group)
              .map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    aria-pressed={item.done}
                    onClick={() => toggle(item.id)}
                    className="flex w-full items-center gap-3 py-3 text-left"
                  >
                    <span
                      className={cn(
                        'flex size-8 shrink-0 items-center justify-center rounded-lg',
                        item.done
                          ? 'bg-primary/10 text-primary'
                          : 'bg-muted text-muted-foreground',
                      )}
                    >
                      {item.done ? (
                        <Check className="size-4" />
                      ) : (
                        <Clock className="size-4" />
                      )}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-medium">{item.title}</span>
                      <span className="block text-xs text-muted-foreground">
                        {item.detail}
                      </span>
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {item.done ? 'Done' : 'Up next'}
                    </span>
                  </button>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

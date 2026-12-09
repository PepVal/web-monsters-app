'use client';

import { useState } from 'react';

import { cn } from '@/lib/utils';

import { companion } from '../companion/data';

const preferences = [
  {
    id: 'notifications',
    label: 'Notifications',
    detail: 'Reminders for quests and spars',
  },
  {
    id: 'sound',
    label: 'Sound',
    detail: 'Soft cues around camp',
  },
] as const;

export function SettingsForm() {
  const [enabled, setEnabled] = useState<Record<string, boolean>>({
    notifications: true,
    sound: false,
  });

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <section className="rounded-xl border bg-card p-4 text-card-foreground shadow-xs sm:p-5">
        <h3 className="text-sm font-semibold">Profile</h3>
        <dl className="mt-3 divide-y text-sm">
          <div className="flex items-center justify-between gap-3 py-3">
            <dt className="text-muted-foreground">Explorer</dt>
            <dd className="font-medium">Explorer</dd>
          </div>
          <div className="flex items-center justify-between gap-3 py-3">
            <dt className="text-muted-foreground">Companion</dt>
            <dd className="font-medium">
              {companion.name}, Lv. {companion.level}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-3 py-3">
            <dt className="text-muted-foreground">Streak</dt>
            <dd className="font-medium tabular-nums">{companion.streak} days</dd>
          </div>
        </dl>
      </section>

      <section className="rounded-xl border bg-card p-4 text-card-foreground shadow-xs sm:p-5">
        <h3 className="text-sm font-semibold">Preferences</h3>
        <ul className="mt-1 divide-y">
          {preferences.map((preference) => {
            const checked = enabled[preference.id];

            return (
              <li key={preference.id}>
                <button
                  type="button"
                  role="switch"
                  aria-checked={checked}
                  onClick={() =>
                    setEnabled((current) => ({
                      ...current,
                      [preference.id]: !current[preference.id],
                    }))
                  }
                  className="flex w-full items-center justify-between gap-3 py-3 text-left"
                >
                  <span>
                    <span className="block text-sm font-medium">
                      {preference.label}
                    </span>
                    <span className="block text-xs text-muted-foreground">
                      {preference.detail}
                    </span>
                  </span>
                  <span
                    className={cn(
                      'relative h-5 w-9 shrink-0 rounded-full transition-colors',
                      checked ? 'bg-primary' : 'bg-muted',
                    )}
                  >
                    <span
                      className={cn(
                        'absolute top-0.5 size-4 rounded-full bg-background shadow-sm transition-[left]',
                        checked ? 'left-4' : 'left-0.5',
                      )}
                    />
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}

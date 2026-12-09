'use client';

import { Bell, Flame } from 'lucide-react';
import { usePathname } from 'next/navigation';

import { screenTitle } from './app-nav';
import { Emblem, PlayerPortrait } from './HudMarks';

const AppToolbar = () => {
  const pathname = usePathname();
  const title = screenTitle(pathname);

  return (
    <header className="flex h-14 shrink-0 items-center justify-between gap-3 border-b border-border bg-background px-4 md:px-6">
      <div className="flex min-w-0 items-center gap-2.5">
        <Emblem className="md:hidden" />
        <h1 className="truncate text-sm font-semibold tracking-wide text-foreground">
          {title}
        </h1>
      </div>
      <div className="flex items-center gap-2">
        <div
          className="flex items-center gap-1 rounded-full border border-primary/20 bg-primary/10 px-2 py-0.5 text-xs text-primary"
          role="img"
          aria-label="Streak, 12 days"
        >
          <Flame className="size-3.5" aria-hidden />
          <span>12</span>
        </div>
        <div
          className="relative flex size-8 items-center justify-center rounded-lg border border-border bg-background text-muted-foreground"
          role="img"
          aria-label="Notifications"
        >
          <Bell className="size-4" aria-hidden />
          <span className="absolute top-1 right-1 size-1.5 rounded-full bg-primary" />
        </div>
        <PlayerPortrait />
      </div>
    </header>
  );
};

export default AppToolbar;

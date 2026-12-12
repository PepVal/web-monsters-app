'use client';
import { Bell, Flame } from 'lucide-react';
import { usePathname } from 'next/navigation';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { screenTitle } from './app-nav';
import { AppLogo, PlayerPortrait } from './HudMarks';

const AppToolbar = () => {
  const pathname = usePathname();
  const title = screenTitle(pathname);

  return (
    <header className="flex h-14 shrink-0 items-center justify-between gap-3 bg-sidebar border-b-2 border-border px-4 py-3 md:px-8 md:py-4">
      <div className="flex min-w-0 items-center gap-2.5">
        <AppLogo className="md:hidden rounded-lg" iconClassName="size-4" />
        <h1 className="text-headline-md">{title}</h1>
      </div>
      <div className="flex items-center gap-2">
        <Badge className="bg-tertiary border-tertiary-lip text-tertiary-foreground font-mono">
          <Flame className="size-4" aria-hidden /> 12
        </Badge>
        <Button className="relative" variant="secondary" size="icon-sm">
          <Bell className="size-4" aria-hidden />
          <span className="absolute top-1 right-1.5 size-2 rounded-full bg-destructive animate-bounce" />
        </Button>
        <PlayerPortrait />
      </div>
    </header>
  );
};

export default AppToolbar;

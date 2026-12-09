'use client';

import { Ellipsis } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

import { cn } from '@/lib/utils';

import { dockNav, isNavActive, moreNav } from './app-nav';
import { NavSlot, navSlotFrameClass } from './NavSlot';

const AppDockActionBar = () => {
  const pathname = usePathname();
  const [moreOpen, setMoreOpen] = useState(false);
  const moreActive = moreNav.some((item) =>
    isNavActive(pathname, item.href, item.exact),
  );

  useEffect(() => {
    setMoreOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!moreOpen) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMoreOpen(false);
    };

    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [moreOpen]);

  return (
    <>
      {moreOpen ? (
        <button
          type="button"
          aria-label="Close menu"
          className="fixed inset-0 z-20 md:hidden"
          onClick={() => setMoreOpen(false)}
        />
      ) : null}
      <div className="fixed inset-x-0 bottom-0 z-30 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden">
        {moreOpen ? (
          <div className="mx-auto mb-2 flex max-w-md items-end justify-around rounded-xl border border-border bg-popover p-2 text-popover-foreground shadow-lg">
            {moreNav.map((item) => (
              <NavSlot key={item.href} item={item} size="dock" />
            ))}
          </div>
        ) : null}
        <nav
          aria-label="Destinations"
          className="mx-auto flex max-w-md items-end justify-between rounded-xl border border-border bg-popover px-2 py-1.5 text-popover-foreground shadow-lg"
        >
          {dockNav.map((item) => (
            <NavSlot
              key={item.href}
              item={item}
              size={item.label === 'Arena' ? 'dock-center' : 'dock'}
            />
          ))}
          <button
            type="button"
            aria-expanded={moreOpen}
            aria-label="More destinations"
            onClick={() => setMoreOpen((open) => !open)}
            className="group flex flex-col items-center gap-0.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span className={navSlotFrameClass(moreActive || moreOpen, 'dock')}>
              <Ellipsis className="size-4" strokeWidth={1.75} />
            </span>
            <span
              className={cn(
                'text-[10px] leading-none font-medium tracking-wide',
                moreActive || moreOpen
                  ? 'text-primary'
                  : 'text-muted-foreground group-hover:text-foreground',
              )}
            >
              More
            </span>
          </button>
        </nav>
      </div>
    </>
  );
};

export default AppDockActionBar;

'use client';

import { destinationNav, settingsNav } from './app-nav';
import { Emblem, PlayerPortrait } from './HudMarks';
import { NavSlot } from './NavSlot';

const AppSidebar = () => {
  return (
    <aside className="hidden h-full w-18 shrink-0 flex-col items-center border-r border-sidebar-border bg-sidebar py-3 text-sidebar-foreground md:flex">
      <Emblem />
      <nav
        aria-label="Destinations"
        className="mt-4 flex min-h-0 w-full flex-1 flex-col items-center gap-2 overflow-y-auto px-1"
      >
        {destinationNav.map((item) => (
          <NavSlot key={item.href} item={item} />
        ))}
      </nav>
      <div className="mt-2 flex flex-col items-center gap-2 px-1">
        <NavSlot item={settingsNav} />
        <PlayerPortrait />
      </div>
    </aside>
  );
};

export default AppSidebar;

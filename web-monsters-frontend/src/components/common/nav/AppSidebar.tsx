'use client';
import { destinationNav, settingsNav } from './app-nav';
import { AppLogo, PlayerPortrait } from './HudMarks';
import { NavItem } from './NavItem';

const AppSidebar = () => {
  return (
    <aside className="hidden h-full w-20 shrink-0 flex-col items-center border-r-2 border-sidebar-border bg-sidebar py-5 text-sidebar-foreground md:flex">
      <AppLogo />
      <nav
        aria-label="Destinations"
        className="py-4 flex min-h-0 w-full flex-1 flex-col items-center gap-2 overflow-y-auto px-2"
      >
        {destinationNav.map((item) => (
          <NavItem key={item.href} item={item} />
        ))}
      </nav>
      <div className="pt-2 flex flex-col items-center gap-2 px-2">
        <NavItem item={settingsNav} />
        <PlayerPortrait />
      </div>
    </aside>
  );
};

export default AppSidebar;

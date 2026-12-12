'use client';
import { Ellipsis } from 'lucide-react';

import BasePopover from '../dialogs/BasePopover';
import { dockNav, moreNav } from './app-nav';
import { NavItem } from './NavItem';

const AppDockActionBar = () => {
  return (
    <div className="fixed inset-x-0 bottom-0 left-0 right-0 z-30 md:hidden">
      <nav
        aria-label="Destinations"
        className="w-full flex items-end justify-between border-sidebar-border border-t-2 bg-sidebar p-2 text-sidebar-foreground gap-1 shadow-lg"
      >
        {dockNav.map((item) => (
          <NavItem key={item.href} item={item} />
        ))}
        <BasePopover
          Trigger={
            <button className="group flex flex-col items-center gap-1 px-1 py-2 rounded-lg w-full border-transparent border-2 border-b-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring hover:bg-primary/10 transition-colors duration-100">
              <Ellipsis className="size-5" strokeWidth={2} />
              <p className="text-label-sm">More</p>
            </button>
          }
          title="More destinations"
          classNameContent="w-40"
        >
          {moreNav.map((item) => (
            <NavItem key={item.href} item={item} />
          ))}
        </BasePopover>
      </nav>
    </div>
  );
};

export default AppDockActionBar;

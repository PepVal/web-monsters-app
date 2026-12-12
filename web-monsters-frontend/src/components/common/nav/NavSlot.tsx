'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { cn } from '@/lib/utils';

import { isNavActive, type AppNavItem } from './app-nav';

type NavSlotSize = 'rail' | 'dock' | 'dock-center';

type NavSlotProps = {
  item: AppNavItem;
  size?: NavSlotSize;
  onNavigate?: () => void;
};

const frameSize: Record<NavSlotSize, string> = {
  rail: 'size-8',
  dock: 'size-8',
  'dock-center': 'size-9',
};

export function navSlotFrameClass(active: boolean, size: NavSlotSize = 'rail') {
  return cn(
    'flex items-center justify-center rounded-lg border transition-colors',
    frameSize[size],
    active
      ? 'border-primary bg-primary text-primary-foreground'
      : 'border-border bg-background text-muted-foreground group-hover:bg-accent group-hover:text-accent-foreground',
    size === 'dock-center' && !active && 'border-primary/40 text-primary',
  );
}

export function NavSlot({ item, size = 'rail', onNavigate }: NavSlotProps) {
  const pathname = usePathname();
  const active = isNavActive(pathname, item.href, item.exact);
  const Icon = item.icon;

  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      aria-current={active ? 'page' : undefined}
      className={cn(
        'group flex flex-col items-center gap-0.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
        size === 'dock-center' && '-translate-y-px',
      )}
    >
      <span className={navSlotFrameClass(active, size)}>
        <Icon className="size-4" strokeWidth={1.75} />
      </span>
      <span
        className={cn(
          'text-[10px] leading-none font-medium tracking-wide',
          active
            ? 'text-primary'
            : 'text-muted-foreground group-hover:text-foreground',
        )}
      >
        {item.label}
      </span>
    </Link>
  );
}

interface INavItemProps {
  item: AppNavItem;
}

export const NavItem = ({ item }: INavItemProps) => {
  const pathname = usePathname();
  const active = isNavActive(pathname, item.href, item.exact);
  const Icon = item.icon;

  return (
    <Link
      href={item.href}
      aria-current={active ? 'page' : undefined}
      className={cn(
        'group flex flex-col items-center gap-1 px-1 py-2 rounded-lg w-full border-transparent border-2 border-b-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring hover:bg-primary/10 transition-colors duration-100',
        active &&
          'bg-primary border-primary-lip text-white focus-visible:ring-secondary hover:bg-primary',
      )}
    >
      <Icon className="size-5" strokeWidth={2} />
      <p
        className={cn(
          'text-label-sm',
          active
            ? 'text-white'
            : 'text-muted-foreground group-hover:text-foreground',
        )}
      >
        {item.label}
      </p>
    </Link>
  );
};

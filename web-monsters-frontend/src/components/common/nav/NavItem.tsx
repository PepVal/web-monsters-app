'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { cn } from '@/lib/utils';
import { isNavActive, type AppNavItem } from './app-nav';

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

import type { LucideIcon } from 'lucide-react';
import {
  BookOpen,
  ChartColumn,
  PawPrint,
  ScrollText,
  Settings,
  Swords,
  Tent,
} from 'lucide-react';

export type AppNavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
  exact?: boolean;
};

const camp: AppNavItem = {
  href: '/app',
  label: 'Camp',
  icon: Tent,
  exact: true,
};

const pet: AppNavItem = {
  href: '/app/my-pet',
  label: 'Pet',
  icon: PawPrint,
};

const arena: AppNavItem = {
  href: '/app/arena',
  label: 'Arena',
  icon: Swords,
};

const quests: AppNavItem = {
  href: '/app/tasks',
  label: 'Quests',
  icon: ScrollText,
};

const stats: AppNavItem = {
  href: '/app/statistics',
  label: 'Stats',
  icon: ChartColumn,
};

const log: AppNavItem = {
  href: '/app/history',
  label: 'Log',
  icon: BookOpen,
};

const settings: AppNavItem = {
  href: '/app/settings',
  label: 'Settings',
  icon: Settings,
};

export const destinationNav: AppNavItem[] = [
  camp,
  pet,
  arena,
  quests,
  stats,
  log,
];

export const dockNav: AppNavItem[] = [camp, pet, arena, quests];

export const moreNav: AppNavItem[] = [stats, log, settings];

export const settingsNav: AppNavItem = settings;

export function isNavActive(pathname: string, href: string, exact = false) {
  if (exact) return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function screenTitle(pathname: string) {
  if (
    pathname === '/app/arena/fight' ||
    pathname.startsWith('/app/arena/fight/')
  ) {
    return 'Fight';
  }

  const match = [...destinationNav, settings].find((item) =>
    isNavActive(pathname, item.href, item.exact),
  );

  return match?.label ?? 'Camp';
}

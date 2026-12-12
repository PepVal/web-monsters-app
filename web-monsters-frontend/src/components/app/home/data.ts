import type { LucideIcon } from 'lucide-react';
import { Heart, Smile, Sparkles, Zap } from 'lucide-react';

export const companion = {
  name: 'Bicho',
  level: 7,
  streak: 12,
};

export type CompanionStat = {
  label: string;
  value: number;
  icon: LucideIcon;
  color: string;
  indicatorColor: string;
};

export const companionStats: CompanionStat[] = [
  { label: 'Vitality', value: 78, icon: Heart, color: 'text-[#DB365A]', indicatorColor: 'bg-[#DB365A]' },
  { label: 'Energy', value: 52, icon: Zap, color: 'text-[#EE9800]', indicatorColor: 'bg-[#EE9800]' },
  { label: 'Mood', value: 86, icon: Smile, color: 'text-[#4A3FE2]', indicatorColor: 'bg-[#4A3FE2]' },
  { label: 'Bond', value: 64, icon: Sparkles, color: 'text-[#006093]', indicatorColor: 'bg-[#006093]' },
];

export type Quest = {
  id: string;
  title: string;
  detail: string;
  done: boolean;
  group: 'Today' | 'Later';
};

export const quests: Quest[] = [
  {
    id: 'train',
    title: 'Morning training',
    detail: '20 minutes',
    done: true,
    group: 'Today',
  },
  {
    id: 'feed',
    title: 'Feed Bicho',
    detail: 'Breakfast',
    done: false,
    group: 'Today',
  },
  {
    id: 'spar',
    title: 'Arena spar',
    detail: '1 match',
    done: false,
    group: 'Today',
  },
  {
    id: 'rest',
    title: 'Evening rest',
    detail: 'Wind down',
    done: false,
    group: 'Later',
  },
  {
    id: 'review',
    title: 'Review the log',
    detail: 'Yesterday’s spar',
    done: false,
    group: 'Later',
  },
];

export const logEntries = [
  { title: 'Won a spar', detail: 'Arena', when: '2h ago' },
  { title: 'Finished morning training', detail: 'Camp', when: '5h ago' },
  { title: 'Bond grew', detail: 'Companion', when: 'Yesterday' },
  { title: 'Fed Bicho', detail: 'Camp', when: 'Yesterday' },
  { title: 'Lost a close spar', detail: 'Arena', when: '2 days ago' },
];

export const weekActivity = [
  { day: 'Mon', value: 2 },
  { day: 'Tue', value: 4 },
  { day: 'Wed', value: 3 },
  { day: 'Thu', value: 5 },
  { day: 'Fri', value: 1 },
  { day: 'Sat', value: 4 },
  { day: 'Sun', value: 3 },
];

export const arenaRecord = {
  wins: 6,
  losses: 2,
  rival: 'Pebble',
  rivalLevel: 6,
};

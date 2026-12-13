import type { LucideIcon } from 'lucide-react';
import {
  Hammer,
  Heart,
  Smile,
  Sparkles,
  Sword,
  Trophy,
  Utensils,
  Zap,
} from 'lucide-react';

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
  {
    label: 'Vitality',
    value: 78,
    icon: Heart,
    color: 'text-[#DB365A]',
    indicatorColor: 'bg-[#DB365A]',
  },
  {
    label: 'Energy',
    value: 52,
    icon: Zap,
    color: 'text-[#EE9800]',
    indicatorColor: 'bg-[#EE9800]',
  },
  {
    label: 'Mood',
    value: 86,
    icon: Smile,
    color: 'text-[#4A3FE2]',
    indicatorColor: 'bg-[#4A3FE2]',
  },
  {
    label: 'Bond',
    value: 64,
    icon: Sparkles,
    color: 'text-[#006093]',
    indicatorColor: 'bg-[#006093]',
  },
];

export type TQuest = {
  id: string;
  title: string;
  detail: string;
  done: boolean;
  group: 'Today' | 'Later';
  type: 'food' | 'fight';
};

export const quests: TQuest[] = [
  {
    id: 'train',
    title: 'Morning training',
    detail: '20 minutes',
    done: true,
    group: 'Today',
    type: 'food',
  },
  {
    id: 'feed',
    title: 'Feed Bicho',
    detail: 'Breakfast',
    done: false,
    group: 'Today',
    type: 'food',
  },
  {
    id: 'spar',
    title: 'Arena spar',
    detail: '1 match',
    done: false,
    group: 'Today',
    type: 'fight',
  },
  {
    id: 'rest',
    title: 'Evening rest',
    detail: 'Wind down',
    done: false,
    group: 'Later',
    type: 'fight',
  },
  {
    id: 'review',
    title: 'Review the log',
    detail: 'Yesterday’s spar',
    done: false,
    group: 'Later',
    type: 'food',
  },
];

export type TLogEntry = {
  id: string;
  title: string;
  detail: string;
  when: string;
  icon: LucideIcon;
};

export const logEntries: TLogEntry[] = [
  {
    id: '1',
    title: 'Won a spar',
    detail: 'Arena',
    when: '2h ago',
    icon: Trophy,
  },
  {
    id: '2',
    title: 'Finished morning training',
    detail: 'Camp',
    when: '5h ago',
    icon: Hammer,
  },
  {
    id: '3',
    title: 'Bond grew',
    detail: 'Companion',
    when: 'Yesterday',
    icon: Heart,
  },
  {
    id: '4',
    title: 'Fed Bicho',
    detail: 'Camp',
    when: 'Yesterday',
    icon: Utensils,
  },
  {
    id: '5',
    title: 'Lost a close spar',
    detail: 'Arena',
    when: '2 days ago',
    icon: Sword,
  },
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

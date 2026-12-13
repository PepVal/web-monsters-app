import { Flame, Gift, Swords } from 'lucide-react';
import Link from 'next/link';

import { CompanionMark } from '@/components/app/home/CompanionMark';
import {
  companion,
  companionStats,
  logEntries,
  quests,
} from '@/components/app/home/data';
import StatList from '@/components/app/home/StatList';
import { Badge } from '@/components/ui/badge';
import { Button, buttonVariants } from '@/components/ui/button';
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import HistoryItem from './HistoryItem';
import TaskItem from './tasks/TaskItem';

const today = quests.filter((quest) => quest.group === 'Today');
const recent = logEntries.slice(0, 3);

const HomeScreen = () => {
  return (
    <>
      <header className="flex flex-col gap-1">
        <h2 className="text-display-lg-mobile md:text-display-lg">
          Hello, explorer
        </h2>
        <p className="text-body-md text-muted-foreground">
          {companion.name} is at camp. Day {companion.streak} of the streak.
        </p>
      </header>

      <Card>
        <CardContent className="grid grid-cols-1 md:grid-cols-12">
          <div className="flex flex-col gap-2 md:col-span-6">
            <div className="flex items-center justify-between gap-1">
              <div className="flex items-center gap-2">
                <Badge variant="light" className="text-mono-sm">
                  Lv. 7
                </Badge>
                <p className="hidden md:block text-title-md">Camp explorer</p>
              </div>
              <p className="text-mono-sm md:text-mono-md">1,420 / 2,000 XP</p>
            </div>
            <Progress value={60} className="w-full" trackClassName="h-3.5" />
            <p className="text-body-sm text-muted-foreground">
              580 XP to reach Lv. 8 • Unlocks Forest Cape
            </p>
          </div>
          <div className="border-t-2 md:border-l-2 md:border-t-0 md:col-span-6 pt-3 md:pl-6 md:pt-0 flex items-center">
            <div className="flex items-center w-full justify-between gap-4">
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2">
                  <Flame
                    fill="currentColor"
                    className="size-4 text-amber-500"
                  />
                  <div>
                    <p className="text-title-md">Streak Rewards</p>
                    <p className="text-body-sm text-muted-foreground md:hidden">
                      +50 XP bonus ready
                    </p>
                  </div>
                </div>
                <div className="hidden md:flex flex-wrap items-center gap-1">
                  <Badge
                    variant="light"
                    className="text-mono-sm bg-muted border border-border text-muted-foreground"
                  >
                    D10
                  </Badge>
                  <Badge
                    variant="light"
                    className="text-mono-sm bg-muted border border-border text-muted-foreground"
                  >
                    D11
                  </Badge>
                  <Badge
                    variant="light"
                    className="text-mono-sm bg-tertiary border border-tertiary-lip text-tertiary-foreground"
                  >
                    D12 +50 XP
                  </Badge>
                  <Badge
                    variant="light"
                    className="text-mono-sm bg-muted border border-border text-muted-foreground border-dashed"
                  >
                    D13 Chest
                  </Badge>
                </div>
              </div>
              <Button variant="tertiary">
                <Gift />
                <span>Claim</span>
                <span className="hidden md:block">Day 12</span>
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid items-start gap-4 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardDescription>Companion</CardDescription>
            <CardTitle>Bicho</CardTitle>
            <CardAction>
              <Badge variant="light" className="text-mono-sm">
                Lv. 7
              </Badge>
            </CardAction>
          </CardHeader>
          <CardContent>
            <div className="border flex flex-1 items-center justify-center rounded-lg bg-muted/70">
              <CompanionMark />
            </div>
          </CardContent>
          <CardFooter className="flex justify-between">
            <p className="text-body-md text-muted-foreground">
              Ready for a match.
            </p>
            <Link
              href="/app/my-pet"
              className={buttonVariants({ variant: 'default' })}
            >
              <Swords />
              Fight
            </Link>
          </CardFooter>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Stats</CardTitle>
            <CardAction>
              <Link
                href="/app/stats"
                className="text-secondary hover:underline"
              >
                See all
              </Link>
            </CardAction>
          </CardHeader>
          <CardContent>
            <StatList stats={companionStats} />
          </CardContent>
          <CardFooter>
            <Link
              href="/app/my-pet"
              className={buttonVariants({
                variant: 'secondary',
                className: 'w-full',
              })}
            >
              View pet
            </Link>
          </CardFooter>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Today</CardTitle>
            <CardAction>
              <Link
                href="/app/tasks"
                className="text-secondary hover:underline"
              >
                All tasks
              </Link>
            </CardAction>
          </CardHeader>
          <CardContent>
            <ul className="flex flex-col gap-2">
              {today.map((item) => (
                <TaskItem key={item.title} item={item} done={item.done} />
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent</CardTitle>
            <CardAction>
              <Link
                href="/app/history"
                className="text-secondary hover:underline"
              >
                View history
              </Link>
            </CardAction>
          </CardHeader>
          <CardContent>
            <ul className="flex flex-col divide-y">
              {recent.map((item, index) => (
                <HistoryItem
                  key={item.id}
                  item={item}
                  isFirst={index === 0}
                  isLast={index === recent.length - 1}
                />
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </>
  );
};

export default HomeScreen;

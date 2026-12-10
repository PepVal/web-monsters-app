'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useEffect, useState } from 'react';

import { Panel, Screen, ScreenHeader } from '@/components/common/Panel';
import { Button } from '@/components/ui/button';
import { fightEngine, type IFightResult, type IPet, type TPetType } from '@/helpers/fight-engine';
import { cn } from '@/lib/utils';

import { actionCaption, poseFor, projectFight, resultBanner } from './playback';
import {
  fighterFrom,
  matchupHint,
  petTypes,
  petsByType,
  statLine,
  typeLabel,
} from './presets';

const BattleStage = dynamic(() => import('./BattleStage'), {
  ssr: false,
  loading: () => <div className="h-full w-full bg-muted" />,
});

type Phase = 'setup' | 'playing' | 'done';

function Meter({
  label,
  value,
  max,
}: {
  label: string;
  value: number;
  max: number;
}) {
  const amount = max <= 0 ? 0 : Math.max(0, Math.min(100, (value / max) * 100));

  return (
    <div>
      <div className="mb-1 flex items-center justify-between gap-3 text-xs">
        <span className="text-muted-foreground">{label}</span>
        <span className="font-medium tabular-nums">{Math.round(value)}</span>
      </div>
      <div
        className="h-1.5 overflow-hidden rounded-full bg-muted"
        role="meter"
        aria-label={label}
        aria-valuenow={Math.round(value)}
        aria-valuemin={0}
        aria-valuemax={Math.round(max)}
      >
        <div className="h-full rounded-full bg-primary" style={{ width: `${amount}%` }} />
      </div>
    </div>
  );
}

function TypePicker({
  label,
  value,
  disabled,
  onChange,
}: {
  label: string;
  value: TPetType;
  disabled: boolean;
  onChange: (type: TPetType) => void;
}) {
  return (
    <fieldset className="min-w-0" disabled={disabled}>
      <legend className="text-sm font-medium">{label}</legend>
      <div className="mt-2 flex flex-wrap gap-2">
        {petTypes.map((type) => (
          <Button
            key={type}
            type="button"
            size="sm"
            variant={value === type ? 'default' : 'outline'}
            aria-pressed={value === type}
            onClick={() => onChange(type)}
          >
            {typeLabel(type)}
          </Button>
        ))}
      </div>
      <p className="mt-2 text-xs text-muted-foreground">{statLine(petsByType[value])}</p>
    </fieldset>
  );
}

export default function FightScreen() {
  const [youType, setYouType] = useState<TPetType>('strong');
  const [rivalType, setRivalType] = useState<TPetType>('agile');
  const [you, setYou] = useState<IPet>(() => fighterFrom('strong', 'You'));
  const [rival, setRival] = useState<IPet>(() => fighterFrom('agile', 'Rival'));
  const [fight, setFight] = useState<IFightResult | null>(null);
  const [cursor, setCursor] = useState(0);
  const [phase, setPhase] = useState<Phase>('setup');

  useEffect(() => {
    if (phase !== 'playing' || !fight) return;

    const timeout = window.setTimeout(() => {
      setCursor((current) => current + 1);
    }, 700);

    return () => window.clearTimeout(timeout);
  }, [phase, cursor, fight]);

  useEffect(() => {
    if (phase !== 'playing' || !fight) return;
    if (cursor >= fight.fightLog.length) setPhase('done');
  }, [phase, cursor, fight]);

  function resetToSetup(nextYou: TPetType, nextRival: TPetType) {
    setYouType(nextYou);
    setRivalType(nextRival);
    setYou(fighterFrom(nextYou, 'You'));
    setRival(fighterFrom(nextRival, 'Rival'));
    setFight(null);
    setCursor(0);
    setPhase('setup');
  }

  function start() {
    const nextYou = fighterFrom(youType, 'You');
    const nextRival = fighterFrom(rivalType, 'Rival');
    const result = fightEngine(nextYou, nextRival);
    setYou(nextYou);
    setRival(nextRival);
    setFight(result);
    setCursor(0);
    setPhase(result.fightLog.length === 0 ? 'done' : 'playing');
  }

  function replay() {
    if (!fight || fight.fightLog.length === 0) return;
    setCursor(0);
    setPhase('playing');
  }

  function skip() {
    if (!fight) return;
    setCursor(fight.fightLog.length);
    setPhase('done');
  }

  const revealed = fight
    ? Math.min(
        fight.fightLog.length,
        phase === 'playing' ? cursor + 1 : fight.fightLog.length,
      )
    : 0;
  const vitals = projectFight(you, rival, fight?.fightLog ?? [], revealed);
  const current =
    phase === 'playing' && fight && cursor < fight.fightLog.length
      ? fight.fightLog[cursor]
      : null;
  const shown =
    current ?? (fight && revealed > 0 ? fight.fightLog[revealed - 1] : null);
  const youPose = poseFor('you', you.name, rival.name, current, vitals.youLife);
  const rivalPose = poseFor(
    'rival',
    you.name,
    rival.name,
    current,
    vitals.rivalLife,
  );
  const banner = fight && phase === 'done' ? resultBanner(fight, you.name) : null;

  return (
    <Screen>
      <ScreenHeader
        title="Arena fight"
        description="Pick a type for each side, then watch the rounds play out."
      />

      <Panel>
        <div className="grid gap-4 md:grid-cols-2">
          <TypePicker
            label="You"
            value={youType}
            disabled={phase === 'playing'}
            onChange={(type) => resetToSetup(type, rivalType)}
          />
          <TypePicker
            label="Rival"
            value={rivalType}
            disabled={phase === 'playing'}
            onChange={(type) => resetToSetup(youType, type)}
          />
        </div>
        <p className="mt-4 text-sm text-muted-foreground">{matchupHint(youType, rivalType)}</p>
      </Panel>

      <Panel className="overflow-hidden p-0 sm:p-0">
        <div className="h-72 md:h-[420px]" aria-label="Battle stage">
          <BattleStage you={youPose} rival={rivalPose} />
        </div>
      </Panel>

      <div className="grid gap-4 md:grid-cols-2">
        <Panel>
          <h3 className="text-sm font-semibold">{you.name}</h3>
          <div className="mt-3 flex flex-col gap-3">
            <Meter label="Life" value={vitals.youLife} max={you.attributes.life} />
            <Meter label="Energy" value={vitals.youEnergy} max={you.attributes.energy} />
          </div>
        </Panel>
        <Panel>
          <h3 className="text-sm font-semibold">{rival.name}</h3>
          <div className="mt-3 flex flex-col gap-3">
            <Meter label="Life" value={vitals.rivalLife} max={rival.attributes.life} />
            <Meter
              label="Energy"
              value={vitals.rivalEnergy}
              max={rival.attributes.energy}
            />
          </div>
        </Panel>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted-foreground">
          {banner
            ? `${banner.title} · ${banner.detail} · ${fight?.rounds ?? 0} rounds`
            : shown
              ? actionCaption(shown)
              : 'Both sides are ready.'}
        </p>
        <div className="flex flex-wrap gap-2">
          {phase === 'playing' ? (
            <Button type="button" variant="outline" onClick={skip}>
              Skip
            </Button>
          ) : (
            <Button type="button" onClick={start}>
              {phase === 'done' ? 'New battle' : 'Start battle'}
            </Button>
          )}
          {phase === 'done' ? (
            <Button type="button" variant="outline" onClick={replay}>
              Replay
            </Button>
          ) : null}
          <Link
            href="/app/arena"
            className={cn(
              'inline-flex h-9 items-center justify-center rounded-md px-2.5 text-sm font-medium text-primary hover:underline',
            )}
          >
            Back to arena
          </Link>
        </div>
      </div>

      {banner ? (
        <Panel
          className={cn(
            banner.title === 'Victory' && 'border-primary',
            banner.title === 'Defeat' && 'border-destructive',
          )}
        >
          <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
            Result
          </p>
          <h3 className="mt-1 text-lg font-semibold">{banner.title}</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            {banner.detail}
            {fight ? ` · ${fight.rounds} rounds` : ''}
          </p>
        </Panel>
      ) : null}
    </Screen>
  );
}

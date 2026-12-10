import type { IFightLogEntry, IFightResult, IPet } from '@/helpers/fight-engine';

import type { PetClip } from './usePetClip';

export type FighterPose = {
  clip: PetClip;
  lunge: number;
  defending: boolean;
  flash: boolean;
  down: boolean;
};

export type FightVitals = {
  youLife: number;
  youEnergy: number;
  rivalLife: number;
  rivalEnergy: number;
};

const idlePose: FighterPose = {
  clip: 'Idle',
  lunge: 0,
  defending: false,
  flash: false,
  down: false,
};

export function projectFight(
  you: IPet,
  rival: IPet,
  log: IFightLogEntry[],
  count: number,
): FightVitals {
  let youLife = you.attributes.life;
  let youEnergy = you.attributes.energy;
  let rivalLife = rival.attributes.life;
  let rivalEnergy = rival.attributes.energy;

  for (const entry of log.slice(0, count)) {
    if (entry.actor === you.name) youEnergy = entry.actorEnergy;
    if (entry.actor === rival.name) rivalEnergy = entry.actorEnergy;
    if (entry.targetLife === undefined) continue;
    if (entry.target === you.name) youLife = entry.targetLife;
    if (entry.target === rival.name) rivalLife = entry.targetLife;
  }

  return { youLife, youEnergy, rivalLife, rivalEnergy };
}

export function poseFor(
  side: 'you' | 'rival',
  youName: string,
  rivalName: string,
  entry: IFightLogEntry | null,
  life: number,
): FighterPose {
  const down = life <= 0;
  if (!entry) return { ...idlePose, down };

  const actorName = side === 'you' ? youName : rivalName;
  const isActor = entry.actor === actorName;
  const isTarget = entry.target === actorName;

  if (!isActor) {
    return {
      ...idlePose,
      flash: isTarget && entry.damageDealt > 0,
      down,
    };
  }

  if (entry.action === 'defense') {
    return { ...idlePose, defending: true, down };
  }

  if (entry.action === 'recovery') {
    return { ...idlePose, clip: 'Jump', down };
  }

  if (entry.action === 'special') {
    return { ...idlePose, clip: 'Trick', lunge: 1.15, flash: true, down };
  }

  return { ...idlePose, clip: 'Jump', lunge: 0.7, down };
}

export function actionCaption(entry: IFightLogEntry) {
  const action =
    entry.action.charAt(0).toUpperCase() + entry.action.slice(1);

  if (entry.action === 'recovery' || entry.action === 'defense') {
    return `Round ${entry.round} · ${entry.actor} uses ${action} · energy ${entry.actorEnergy}`;
  }

  const guard = entry.targetDefending ? ' · through defense' : '';
  return `Round ${entry.round} · ${entry.actor} uses ${action} on ${entry.target} · ${entry.damageDealt} damage${guard}`;
}

export function resultBanner(result: IFightResult, youName: string) {
  if (result.outcome === 'win') {
    const victory = result.winner?.name === youName;
    return {
      title: victory ? 'Victory' : 'Defeat',
      detail: 'Knockout',
    };
  }

  if (result.reason === 'max-rounds') {
    return { title: 'Draw', detail: 'Round limit' };
  }

  if (result.reason === 'mutual-knockout') {
    return { title: 'Draw', detail: 'Both pets fell' };
  }

  return { title: 'Draw', detail: 'No winner' };
}

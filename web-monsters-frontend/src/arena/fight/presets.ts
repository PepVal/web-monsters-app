import type { IPet, TPetType } from '@/helpers/fight-engine';

export const petTypes: TPetType[] = ['strong', 'agile', 'technical'];

const strong: IPet = {
  name: 'Strong',
  type: 'strong',
  description: 'A pet with high attack and defense.',
  attributes: {
    life: 100,
    attack: 20,
    defense: 15,
    speed: 10,
    energy: 50,
  },
};

const agile: IPet = {
  name: 'Agile',
  type: 'agile',
  description: 'A pet with high speed and agility.',
  attributes: {
    life: 80,
    attack: 15,
    defense: 10,
    speed: 25,
    energy: 60,
  },
};

const technical: IPet = {
  name: 'Technical',
  type: 'technical',
  description: 'A pet with balanced attributes and special abilities.',
  attributes: {
    life: 90,
    attack: 18,
    defense: 12,
    speed: 15,
    energy: 55,
  },
};

export const petsByType: Record<TPetType, IPet> = {
  strong,
  agile,
  technical,
};

const typeBeats: Record<TPetType, TPetType> = {
  strong: 'agile',
  agile: 'technical',
  technical: 'strong',
};

export function typeLabel(type: TPetType) {
  return type.charAt(0).toUpperCase() + type.slice(1);
}

export function matchupHint(you: TPetType, rival: TPetType) {
  if (you === rival) return 'Same type. Neither side has an advantage.';
  if (typeBeats[you] === rival) return `${typeLabel(you)} beats ${typeLabel(rival)}.`;
  return `${typeLabel(rival)} beats ${typeLabel(you)}.`;
}

export function fighterFrom(type: TPetType, side: 'You' | 'Rival'): IPet {
  const preset = petsByType[type];
  return {
    ...preset,
    name: `${side} ${typeLabel(type)}`,
    attributes: { ...preset.attributes },
  };
}

export function statLine(pet: IPet) {
  const { life, attack, defense, speed, energy } = pet.attributes;
  return `Life ${life} · Attack ${attack} · Defense ${defense} · Speed ${speed} · Energy ${energy}`;
}

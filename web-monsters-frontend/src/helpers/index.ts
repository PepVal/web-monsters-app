import { fightEngine, IPet } from './fight-engine';

const StrongPet: IPet = {
  name: 'Strong Pet',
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

const AgilePet: IPet = {
  name: 'Agile Pet',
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

const TechnicalPet: IPet = {
  name: 'Technical Pet',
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

async function main() {
  const result = fightEngine(StrongPet, TechnicalPet);
  console.log('MATCH BETWEEN', StrongPet.name, 'AND', AgilePet.name);
  console.log('--------------------------------');
  console.log('START STATS');
  console.log('--------------------------------');
  console.log(
    `${StrongPet.name} life: ${StrongPet.attributes.life}, energy: ${StrongPet.attributes.energy}`,
  );
  console.log(
    `${AgilePet.name} life: ${AgilePet.attributes.life}, energy: ${AgilePet.attributes.energy}`,
  );
  console.log(
    `${TechnicalPet.name} life: ${TechnicalPet.attributes.life}, energy: ${TechnicalPet.attributes.energy}`,
  );
  console.log('--------------------------------');
  console.log('FIGHT LOG');
  console.log('--------------------------------');
  let lastRoundLog = 0;
  for (const log of result.fightLog) {
    await new Promise((resolve) => setTimeout(resolve, 3000));
    if (log.round !== lastRoundLog) {
      lastRoundLog = log.round;
      console.log('--------------------------------');
      console.log('ROUND', log.round);
      console.log('--------------------------------');
    }
    console.log(`${log.actor} USE ${log.action} TO ${log.target}`);
    console.log(
      `${log.actor} DEALS ${log.damageDealt} DAMAGE TO ${log.target}`,
    );
    console.log(
      `${log.target} DEFENDS WITH ${
        log.targetDefending ? 'DEFENSE' : 'NO DEFENSE'
      }`,
    );
    console.log(`${log.target} RECEIVES ${log.damageDealt} DAMAGE`);
    console.log(`${log.target} LIFE: ${log.targetLife}`);
    console.log(`${log.actor} ENERGY: ${log.actorEnergy}`);
    console.log('--------------------------------');
  }
  console.log('--------------------------------');
  console.log('RESULT', result.outcome);
  console.log('WINNER', result.winner?.name);
  console.log('LOSER', result.loser?.name);
  console.log('REASON', result.reason);
  console.log('ROUNDS', result.rounds);
  console.log('--------------------------------');
}

main();

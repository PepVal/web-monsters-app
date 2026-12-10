interface IPetAttributes {
  life: number;
  attack: number;
  defense: number;
  speed: number;
  energy: number;
}

/** strong beats agile, agile beats technical, technical beats strong */
export type TPetType = "strong" | "agile" | "technical";

export interface IPet {
  name: string;
  type: TPetType;
  description?: string;
  attributes: IPetAttributes;
}

export type TFightAction = "basic" | "special" | "defense" | "recovery";

export type TFightOutcome = "win" | "draw";

export type TFightEndReason =
  | "knockout"
  | "mutual-knockout"
  | "max-rounds"
  | "invalid-start";

export interface IFightLogEntry {
  round: number;
  actor: string;
  action: TFightAction;
  target?: string;
  damageDealt: number;
  actorEnergy: number;
  targetLife?: number;
  /** Set on attacks when the target had already chosen defense this round. */
  targetDefending?: boolean;
}

export interface IFightResult {
  outcome: TFightOutcome;
  winner?: IPet;
  loser?: IPet;
  reason: TFightEndReason;
  rounds: number;
  fightLog: IFightLogEntry[];
}

/** Battle copy. The pets passed in are never mutated. */
interface IBattlePet {
  source: IPet;
  name: string;
  type: TPetType;
  life: number;
  maxLife: number;
  attack: number;
  defense: number;
  speed: number;
  energy: number;
  maxEnergy: number;
}

const BASIC_ATTACK_COST = 10;
const SPECIAL_ATTACK_COST = 30;
const DEFENSE_COST = 15;
/**
 * Recovery spends the action and costs 0 energy.
 * 25 is enough for a recover → basic → basic → recover cycle to climb
 * back to the special cost, so a type advantage still matters after the
 * opening energy is gone.
 */
const RECOVERY_GAIN = 25;
/** "Little life" is under 30% of the life the pet started the fight with. */
const LOW_LIFE_RATIO = 0.3;
const SPECIAL_ATTACK_FACTOR = 1.5;
/** Defense action keeps half of the incoming hit. */
const DEFENSE_DAMAGE_FACTOR = 0.5;
const TYPE_ADVANTAGE_MULTIPLIER = 1.25;
const TYPE_DISADVANTAGE_MULTIPLIER = 0.8;
/**
 * Every landed hit removes at least 1 life. Without this floor, a pet whose
 * attack does not exceed the target's defense deals 0 forever.
 */
const MIN_DAMAGE = 1;
/**
 * Safety cap. Life only falls when someone attacks, but two pets that can
 * only recover would otherwise spin forever.
 */
const MAX_ROUNDS = 200;

const TYPE_BEATS: Record<TPetType, TPetType> = {
  strong: "agile",
  agile: "technical",
  technical: "strong",
};

function enterBattle(pet: IPet): IBattlePet {
  const { life, attack, defense, speed, energy } = pet.attributes;
  return {
    source: pet,
    name: pet.name,
    type: pet.type,
    life,
    maxLife: life,
    attack,
    defense,
    speed,
    energy,
    maxEnergy: energy,
  };
}

function typeMultiplier(attacker: TPetType, defender: TPetType): number {
  if (attacker === defender) return 1;
  return TYPE_BEATS[attacker] === defender
    ? TYPE_ADVANTAGE_MULTIPLIER
    : TYPE_DISADVANTAGE_MULTIPLIER;
}

/**
 * Damage from a committed attack.
 * The defense action is already chosen, because both pets pick before either resolves.
 * The defense stat is always subtracted. The result is never below 1.
 */
function attackDamage(
  attacker: IBattlePet,
  defender: IBattlePet,
  action: "basic" | "special",
  defenderIsDefending: boolean
): number {
  const offense =
    action === "special"
      ? attacker.attack * SPECIAL_ATTACK_FACTOR
      : attacker.attack;
  const afterDefenseStat = Math.max(MIN_DAMAGE, offense - defender.defense);
  const typed = afterDefenseStat * typeMultiplier(attacker.type, defender.type);
  const afterGuard = defenderIsDefending
    ? typed * DEFENSE_DAMAGE_FACTOR
    : typed;
  return Math.max(MIN_DAMAGE, Math.round(afterGuard));
}

/**
 * Fight engine for two pets.
 *
 * Each round both pets choose one action from the same snapshot, then both
 * actions resolve. Speed only orders the log. It does not cancel the slower
 * pet, so two lethal hits in the same round are a draw.
 *
 * Action priority (first match wins):
 * 1. Recovery, when energy cannot pay for a basic attack.
 * 2. Defense, when life is low and defense is affordable.
 * 3. Special attack, when it is affordable and either finishes the opponent
 *    or the type cycle favors this pet.
 * 4. Basic attack, in every other legal case.
 */
export function fightEngine(pet1: IPet, pet2: IPet): IFightResult {
  const fightLog: IFightLogEntry[] = [];
  const first = enterBattle(pet1);
  const second = enterBattle(pet2);

  // A pet that is already at 0 life never enters the loop. One living pet
  // wins without a round; if both are already down, nobody won.
  if (first.life <= 0 || second.life <= 0) {
    if (first.life <= 0 && second.life <= 0) {
      return {
        outcome: "draw",
        reason: "invalid-start",
        rounds: 0,
        fightLog,
      };
    }
    const winner = first.life <= 0 ? second : first;
    const loser = first.life <= 0 ? first : second;
    return {
      outcome: "win",
      winner: winner.source,
      loser: loser.source,
      reason: "invalid-start",
      rounds: 0,
      fightLog,
    };
  }

  /**
   * One legal action for the current snapshot.
   * The opponent's choice this round is not visible yet, so a finishing
   * special is estimated as if the target were not defending.
   */
  function chooseAction(actor: IBattlePet, opponent: IBattlePet): TFightAction {
    // Not enough energy for a basic attack. Recovery is the only action
    // that spends nothing, so it is the only legal choice under 10 energy.
    // This is checked before defense and special: those cost even more.
    if (actor.energy < BASIC_ATTACK_COST) {
      return "recovery";
    }

    const lifeRatio = actor.life / actor.maxLife;
    // Little life, and the 15 energy defense cost is covered.
    // Survival comes before the special: a knockout this round ends the
    // fight before extra damage can matter. A critical pet that cannot
    // afford defense falls through and still attacks.
    if (lifeRatio < LOW_LIFE_RATIO && actor.energy >= DEFENSE_COST) {
      return "defense";
    }

    const canPaySpecial = actor.energy >= SPECIAL_ATTACK_COST;
    const specialWouldFinish =
      attackDamage(actor, opponent, "special", false) >= opponent.life;
    const hasTypeAdvantage = typeMultiplier(actor.type, opponent.type) > 1;
    // "Enough energy and can do high damage": the special is affordable,
    // and it either ends the fight or the type cycle favors this pet.
    // A special is not spent just because 30 energy happens to be available.
    if (canPaySpecial && (specialWouldFinish || hasTypeAdvantage)) {
      return "special";
    }

    // Normal conditions. Energy was already confirmed to cover this cost.
    return "basic";
  }

  let rounds = 0;

  while (first.life > 0 && second.life > 0 && rounds < MAX_ROUNDS) {
    rounds++;

    // Both choices are locked before either side pays a cost or takes damage.
    const firstAction = chooseAction(first, second);
    const secondAction = chooseAction(second, first);
    const chosen = new Map<IBattlePet, TFightAction>([
      [first, firstAction],
      [second, secondAction],
    ]);

    // Faster pet is recorded first. Equal speed falls back to name, then to
    // the original argument order, so the same two pets always log the same way.
    const turnOrder = [first, second]
      .map((pet, index) => ({ pet, index }))
      .sort((a, b) => {
        if (b.pet.speed !== a.pet.speed) return b.pet.speed - a.pet.speed;
        const byName = a.pet.name.localeCompare(b.pet.name);
        if (byName !== 0) return byName;
        return a.index - b.index;
      })
      .map((entry) => entry.pet);

    for (const actor of turnOrder) {
      const opponent = actor === first ? second : first;
      const action = chosen.get(actor)!;

      if (action === "recovery") {
        // The action is the cost: no attack this round. Energy cannot rise
        // past the amount the pet started with.
        actor.energy = Math.min(actor.maxEnergy, actor.energy + RECOVERY_GAIN);
        fightLog.push({
          round: rounds,
          actor: actor.name,
          action,
          damageDealt: 0,
          actorEnergy: actor.energy,
        });
        continue;
      }

      if (action === "defense") {
        // Paying the cost is this pet's action. The damage reduction is
        // applied on the opponent's attack, even if that attack is logged first.
        actor.energy -= DEFENSE_COST;
        fightLog.push({
          round: rounds,
          actor: actor.name,
          action,
          damageDealt: 0,
          actorEnergy: actor.energy,
        });
        continue;
      }

      const cost =
        action === "special" ? SPECIAL_ATTACK_COST : BASIC_ATTACK_COST;
      actor.energy -= cost;
      // The target's defense choice already exists, whether or not that
      // action has been logged. Both hits land even when the first one is lethal,
      // which is what makes a mutual knockout possible.
      const targetDefending = chosen.get(opponent) === "defense";
      const damage = attackDamage(actor, opponent, action, targetDefending);
      opponent.life = Math.max(0, opponent.life - damage);
      fightLog.push({
        round: rounds,
        actor: actor.name,
        action,
        target: opponent.name,
        damageDealt: damage,
        actorEnergy: actor.energy,
        targetLife: opponent.life,
        targetDefending,
      });
    }

    const firstDown = first.life <= 0;
    const secondDown = second.life <= 0;

    // Both committed hits landed and both lives reached 0: neither pet wins.
    if (firstDown && secondDown) {
      return {
        outcome: "draw",
        reason: "mutual-knockout",
        rounds,
        fightLog,
      };
    }

    if (firstDown || secondDown) {
      const winner = firstDown ? second : first;
      const loser = firstDown ? first : second;
      return {
        outcome: "win",
        winner: winner.source,
        loser: loser.source,
        reason: "knockout",
        rounds,
        fightLog,
      };
    }
  }

  // Both are still alive only because the round cap stopped the loop.
  return {
    outcome: "draw",
    reason: "max-rounds",
    rounds,
    fightLog,
  };
}

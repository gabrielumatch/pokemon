import {
  DECAY_RATES,
  EXPERIENCE_POINTS,
  HEALTH_IMPACT,
  EXPERIENCE_PER_LEVEL,
  LEVEL_UP_STAT_BOOST,
  EVOLUTION_LEVEL,
  EVOLUTION_LEVELS,
  CRITICAL_STAT_THRESHOLD,
} from "../constants/pokemon-constants";

// Expanded Pokemon data interface to include evolution chain information
export interface PokemonData {
  id: number;
  name: string;
  sprite: string;
  types: string[];
  level: number;
  experience: number;
  hunger: number;
  happiness: number;
  cleanliness: number;
  energy: number;
  health: number;
  lastCaredFor: string;
  lastDecayAt?: string; // When stat decay was last applied (falls back to lastCaredFor)
  evolvesTo?: number | null;
  evolutionStage?: number; // 0 = base, 1 = first evolution, 2 = final evolution
  evolutionDetails?: EvolutionDetail; // Updated to use the shared type
}

// Shared evolution detail type
export interface EvolutionDetail {
  evolvesTo: number | null; // Pokemon ID to evolve to
  minLevel: number; // Level required for evolution
  evolutionName?: string; // Name of the evolved form (optional)
  evolutionSprite?: string; // Sprite URL of the evolved form (optional)
}

/**
 * Apply the stat decay accumulated since decay was last applied.
 *
 * Elapsed time is measured from `lastDecayAt` (or `lastCaredFor` for data saved
 * before that field existed), and `lastDecayAt` is advanced to `now`, so the
 * same period is never subtracted twice.
 */
export function calculateStatDecay(
  pokemon: PokemonData,
  now: Date = new Date()
): PokemonData {
  const decayFrom = new Date(pokemon.lastDecayAt ?? pokemon.lastCaredFor);

  // Calculate hours since decay was last applied
  const hoursSinceLastDecay = Math.max(
    0,
    (now.getTime() - decayFrom.getTime()) / (1000 * 60 * 60)
  );

  // If less than a minute has passed, leave everything (including the
  // timestamp) untouched so the time keeps accumulating
  if (hoursSinceLastDecay < 1 / 60) {
    return pokemon;
  }

  // Calculate stat decay based on time
  const hungerDecay = DECAY_RATES.HUNGER * hoursSinceLastDecay;
  const happinessDecay = DECAY_RATES.HAPPINESS * hoursSinceLastDecay;
  const cleanlinessDecay = DECAY_RATES.CLEANLINESS * hoursSinceLastDecay;
  const energyDecay = DECAY_RATES.ENERGY * hoursSinceLastDecay;

  // Calculate additional health decay if other stats are critically low
  let healthDecay = DECAY_RATES.HEALTH * hoursSinceLastDecay;

  if (pokemon.hunger - hungerDecay < CRITICAL_STAT_THRESHOLD) {
    healthDecay += HEALTH_IMPACT.LOW_HUNGER * hoursSinceLastDecay;
  }

  if (pokemon.happiness - happinessDecay < CRITICAL_STAT_THRESHOLD) {
    healthDecay += HEALTH_IMPACT.LOW_HAPPINESS * hoursSinceLastDecay;
  }

  if (pokemon.energy - energyDecay < CRITICAL_STAT_THRESHOLD) {
    healthDecay += HEALTH_IMPACT.LOW_ENERGY * hoursSinceLastDecay;
  }

  if (pokemon.cleanliness - cleanlinessDecay < CRITICAL_STAT_THRESHOLD) {
    healthDecay += HEALTH_IMPACT.LOW_CLEANLINESS * hoursSinceLastDecay;
  }

  return {
    ...pokemon,
    hunger: Math.max(0, pokemon.hunger - hungerDecay),
    happiness: Math.max(0, pokemon.happiness - happinessDecay),
    cleanliness: Math.max(0, pokemon.cleanliness - cleanlinessDecay),
    energy: Math.max(0, pokemon.energy - energyDecay),
    health: Math.max(0, pokemon.health - healthDecay),
    lastDecayAt: now.toISOString(),
  };
}

/**
 * Perform a care action and update Pokémon stats and experience
 */
export function performCareAction(
  pokemon: PokemonData,
  action: "feed" | "play" | "clean" | "sleep"
): PokemonData {
  // Clone the pokemon object to avoid direct mutation
  let updatedPokemon = { ...pokemon };

  // Apply stat improvements based on action
  switch (action) {
    case "feed":
      updatedPokemon.hunger = Math.min(100, updatedPokemon.hunger + 20);
      updatedPokemon.experience += EXPERIENCE_POINTS.FEED;
      break;
    case "play":
      updatedPokemon.happiness = Math.min(100, updatedPokemon.happiness + 15);
      updatedPokemon.energy = Math.max(0, updatedPokemon.energy - 5); // Playing takes energy
      updatedPokemon.experience += EXPERIENCE_POINTS.PLAY;
      break;
    case "clean":
      updatedPokemon.cleanliness = Math.min(
        100,
        updatedPokemon.cleanliness + 25
      );
      updatedPokemon.experience += EXPERIENCE_POINTS.CLEAN;
      break;
    case "sleep":
      updatedPokemon.energy = Math.min(100, updatedPokemon.energy + 30);
      updatedPokemon.hunger = Math.max(0, updatedPokemon.hunger - 5); // Sleeping makes Pokemon hungry
      updatedPokemon.experience += EXPERIENCE_POINTS.SLEEP;
      break;
  }

  // Improve health a bit if caring for the Pokemon
  updatedPokemon.health = Math.min(100, updatedPokemon.health + 2);

  // Update lastCaredFor timestamp
  updatedPokemon.lastCaredFor = new Date().toISOString();

  // Check if Pokemon should level up
  updatedPokemon = checkLevelUp(updatedPokemon);

  return updatedPokemon;
}

/**
 * Check if the Pokémon has earned enough experience to level up
 */
export function checkLevelUp(pokemon: PokemonData): PokemonData {
  // Clone the pokemon to avoid direct mutation
  const updatedPokemon = { ...pokemon };

  // Level cap at 50 (or highest level in the game)
  if (updatedPokemon.level >= EXPERIENCE_PER_LEVEL.length) {
    console.log(
      `Level cap reached: ${updatedPokemon.level}/${EXPERIENCE_PER_LEVEL.length}`
    );
    return updatedPokemon;
  }

  // Check if experience is enough for next level
  const expNeededForNextLevel = EXPERIENCE_PER_LEVEL[updatedPokemon.level];

  console.log(
    `Experience check: ${
      updatedPokemon.experience
    }/${expNeededForNextLevel} needed for level ${updatedPokemon.level + 1}`
  );

  if (updatedPokemon.experience >= expNeededForNextLevel) {
    // Level up!
    const oldLevel = updatedPokemon.level;
    updatedPokemon.level += 1;
    console.log(
      `LEVEL UP! ${pokemon.name} leveled up from ${oldLevel} to ${updatedPokemon.level}!`
    );

    // Boost stats as a reward for leveling up
    updatedPokemon.hunger = Math.min(
      100,
      updatedPokemon.hunger + LEVEL_UP_STAT_BOOST
    );
    updatedPokemon.happiness = Math.min(
      100,
      updatedPokemon.happiness + LEVEL_UP_STAT_BOOST
    );
    updatedPokemon.cleanliness = Math.min(
      100,
      updatedPokemon.cleanliness + LEVEL_UP_STAT_BOOST
    );
    updatedPokemon.energy = Math.min(
      100,
      updatedPokemon.energy + LEVEL_UP_STAT_BOOST
    );
    updatedPokemon.health = Math.min(
      100,
      updatedPokemon.health + LEVEL_UP_STAT_BOOST
    );

    // Check if the Pokémon can evolve after leveling up
    const canEvolveAfterLevelUp = canEvolve(updatedPokemon);
    console.log(
      `Evolution check after level up: ${
        canEvolveAfterLevelUp ? "CAN EVOLVE" : "cannot evolve yet"
      }`
    );
  }

  return updatedPokemon;
}

/**
 * Check if the Pokémon is eligible for evolution
 */
export function canEvolve(pokemon: PokemonData): boolean {
  console.log(
    `[EVOLUTION CHECK] Checking if ${pokemon.name} (ID: ${pokemon.id}, Level: ${pokemon.level}) can evolve`
  );

  // If we have detailed evolution data, use that
  if (pokemon.evolutionDetails) {
    console.log(
      `[EVOLUTION CHECK] Using evolution details: ${JSON.stringify(
        pokemon.evolutionDetails
      )}`
    );
    const result =
      pokemon.evolutionDetails.evolvesTo !== null &&
      pokemon.level >= pokemon.evolutionDetails.minLevel;
    console.log(
      `[EVOLUTION CHECK] Evolution possible: ${result}, needs level ${pokemon.evolutionDetails.minLevel}, current: ${pokemon.level}`
    );
    return result;
  }

  // Fallback to the old system for backward compatibility
  if (!pokemon.evolvesTo) {
    console.log(`[EVOLUTION CHECK] No evolution target defined`);
    return false;
  }

  // Set evolution stage to 0 (base form) if not defined
  const currentStage = pokemon.evolutionStage || 0;
  console.log(`[EVOLUTION CHECK] Current evolution stage: ${currentStage}`);

  // Use the predefined evolution levels based on stage
  if (currentStage === 0 && pokemon.level >= EVOLUTION_LEVELS.FIRST) {
    console.log(
      `[EVOLUTION CHECK] Base form can evolve at level ${EVOLUTION_LEVELS.FIRST}`
    );
    return true; // Base form can evolve at level 10
  } else if (currentStage === 1 && pokemon.level >= EVOLUTION_LEVELS.SECOND) {
    console.log(
      `[EVOLUTION CHECK] First evolution can evolve at level ${EVOLUTION_LEVELS.SECOND}`
    );
    return true; // First evolution can evolve at level 50
  }

  console.log(`[EVOLUTION CHECK] Cannot evolve yet`);
  return false;
}

/**
 * Get a friendly status description based on the Pokémon's stats
 */
export function getPokemonStatus(pokemon: PokemonData): string {
  if (pokemon.health < 20) {
    return "Sick";
  } else if (pokemon.hunger < 20) {
    return "Hungry";
  } else if (pokemon.happiness < 20) {
    return "Sad";
  } else if (pokemon.cleanliness < 20) {
    return "Dirty";
  } else if (pokemon.energy < 20) {
    return "Tired";
  } else if (pokemon.happiness > 80 && pokemon.hunger > 80) {
    return "Happy";
  } else {
    return "Normal";
  }
}

// Guide for evolution levels of first generation starters
export const STARTER_EVOLUTION_LEVELS: {
  [key: number]: EvolutionDetail;
} = {
  // Bulbasaur line
  1: { evolvesTo: 2, minLevel: 16 }, // Bulbasaur → Ivysaur at level 16
  2: { evolvesTo: 3, minLevel: 32 }, // Ivysaur → Venusaur at level 32

  // Charmander line
  4: { evolvesTo: 5, minLevel: 16 }, // Charmander → Charmeleon at level 16
  5: { evolvesTo: 6, minLevel: 36 }, // Charmeleon → Charizard at level 36

  // Squirtle line
  7: { evolvesTo: 8, minLevel: 16 }, // Squirtle → Wartortle at level 16
  8: { evolvesTo: 9, minLevel: 36 }, // Wartortle → Blastoise at level 36

  // Pikachu line
  25: { evolvesTo: 26, minLevel: 30 }, // Pikachu → Raichu at level 30 (with Thunder Stone)

  // Eevee has multiple evolutions, but for simplicity:
  133: { evolvesTo: 134, minLevel: 25 }, // Eevee → Vaporeon at level 25 (with Water Stone)
};

/**
 * Get evolution details for a specific Pokémon by ID
 */
export function getEvolutionDetails(pokemonId: number) {
  return STARTER_EVOLUTION_LEVELS[pokemonId] || null;
}

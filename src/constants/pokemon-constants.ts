// Constants for Pokémon stat decay
export const DECAY_RATES = {
  // Points lost per hour for each stat
  HUNGER: 5,
  HAPPINESS: 3,
  CLEANLINESS: 4,
  ENERGY: 2,
  HEALTH: 1,
};

// Experience points gained for each care action
export const EXPERIENCE_POINTS = {
  FEED: 5,
  PLAY: 7,
  CLEAN: 3,
  SLEEP: 4,
};

// Health impact when other stats are low (below 30)
export const HEALTH_IMPACT = {
  LOW_HUNGER: 2, // Health points lost per hour when hunger is low
  LOW_HAPPINESS: 1, // Health points lost per hour when happiness is low
  LOW_ENERGY: 1.5, // Health points lost per hour when energy is low
  LOW_CLEANLINESS: 1, // Health points lost per hour when cleanliness is low
};

// Experience required for each level (1-based indexing, so level 1 is at index 0)
export const EXPERIENCE_PER_LEVEL = [
  0, // Level 1
  20, // Level 2
  50, // Level 3
  100, // Level 4
  150, // Level 5
  220, // Level 6
  300, // Level 7
  400, // Level 8
  500, // Level 9
  600, // Level 10
];

// Stat boost when leveling up
export const LEVEL_UP_STAT_BOOST = 10;

// Threshold to determine if evolution is possible (level 10)
export const EVOLUTION_LEVEL = 10;

// Critical stat threshold (when health starts declining faster)
export const CRITICAL_STAT_THRESHOLD = 30;

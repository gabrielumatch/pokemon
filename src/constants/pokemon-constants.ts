// Constants for Pokémon stat decay
export const DECAY_RATES = {
  // Points lost per hour for each stat
  HUNGER: 15,
  HAPPINESS: 10,
  CLEANLINESS: 12,
  ENERGY: 8,
  HEALTH: 3,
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
  700, // Level 11
  800, // Level 12
  900, // Level 13
  1000, // Level 14
  1100, // Level 15
  1200, // Level 16
  1300, // Level 17
  1400, // Level 18
  1500, // Level 19
  1600, // Level 20
  1700, // Level 21
  1800, // Level 22
  1900, // Level 23
  2000, // Level 24
  2100, // Level 25
  2200, // Level 26
  2300, // Level 27
  2400, // Level 28
  2500, // Level 29
  2600, // Level 30
  2700, // Level 31
  2800, // Level 32
  2900, // Level 33
  3000, // Level 34
  3100, // Level 35
  3200, // Level 36
  3300, // Level 37
  3400, // Level 38
  3500, // Level 39
  3600, // Level 40
  3700, // Level 41
  3800, // Level 42
  3900, // Level 43
  4000, // Level 44
  4100, // Level 45
  4200, // Level 46
  4300, // Level 47
  4400, // Level 48
  4500, // Level 49
  4600, // Level 50
];

// Stat boost when leveling up
export const LEVEL_UP_STAT_BOOST = 10;

// Evolution levels for each stage
export const EVOLUTION_LEVELS = {
  FIRST: 10, // First evolution at level 10
  SECOND: 50, // Second evolution at level 50
};

// Previous single evolution level (now replaced with EVOLUTION_LEVELS)
// Only keeping for backward compatibility
export const EVOLUTION_LEVEL = EVOLUTION_LEVELS.FIRST;

// Threshold for critically low stats
export const CRITICAL_STAT_THRESHOLD = 30;

// Add notification threshold constants at the end of the file

// Critical thresholds for Pokémon stats
export const HUNGER_CRITICAL = 20;
export const HAPPINESS_CRITICAL = 20;
export const CLEANLINESS_CRITICAL = 20;
export const ENERGY_CRITICAL = 20;
export const HEALTH_CRITICAL = 30;

import { calculateStatDecay, PokemonData } from "../pokemon-helpers";

const HOUR = 60 * 60 * 1000;
const start = new Date("2025-01-01T12:00:00.000Z");
const at = (ms: number) => new Date(start.getTime() + ms);

const makePokemon = (overrides: Partial<PokemonData> = {}): PokemonData => ({
  id: 7,
  name: "Squirtle",
  sprite: "",
  types: ["water"],
  level: 5,
  experience: 0,
  hunger: 100,
  happiness: 100,
  cleanliness: 100,
  energy: 100,
  health: 100,
  lastCaredFor: start.toISOString(),
  ...overrides,
});

const stats = (p: PokemonData) => [
  p.hunger,
  p.happiness,
  p.cleanliness,
  p.energy,
  p.health,
];

describe("calculateStatDecay", () => {
  it("falls back to lastCaredFor when lastDecayAt is missing", () => {
    const decayed = calculateStatDecay(makePokemon(), at(HOUR));

    expect(stats(decayed)).toEqual([85, 90, 88, 92, 97]);
    expect(decayed.lastDecayAt).toBe(at(HOUR).toISOString());
  });

  it("does not apply the same elapsed time twice", () => {
    const once = calculateStatDecay(makePokemon(), at(HOUR));
    const twice = calculateStatDecay(once, at(HOUR));

    expect(stats(twice)).toEqual(stats(once));
  });

  it("gives the same result in steps as in one go", () => {
    const stepped = calculateStatDecay(
      calculateStatDecay(makePokemon(), at(HOUR)),
      at(2 * HOUR)
    );
    const single = calculateStatDecay(makePokemon(), at(2 * HOUR));

    stats(stepped).forEach((value, i) =>
      expect(value).toBeCloseTo(stats(single)[i])
    );
    expect(stepped.lastDecayAt).toBe(single.lastDecayAt);
  });

  it("leaves stats and timestamp alone for less than a minute", () => {
    const pokemon = makePokemon({ lastDecayAt: start.toISOString() });
    const result = calculateStatDecay(pokemon, at(30 * 1000));

    expect(result).toBe(pokemon);
  });

  it("measures from lastDecayAt rather than lastCaredFor", () => {
    const pokemon = makePokemon({ lastDecayAt: at(HOUR).toISOString() });
    const decayed = calculateStatDecay(pokemon, at(2 * HOUR));

    expect(stats(decayed)).toEqual([85, 90, 88, 92, 97]);
  });

  it("costs extra health when needs fall below the critical threshold", () => {
    const pokemon = makePokemon({ hunger: 20 });
    const decayed = calculateStatDecay(pokemon, at(HOUR));

    expect(decayed.hunger).toBe(5);
    expect(decayed.health).toBe(95); // 3 base + 2 for low hunger
  });
});

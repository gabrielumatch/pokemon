# Pokémon Care

A Tamagotchi-style mobile game built with React Native and Expo: pick a starter Pokémon, keep its needs up as they drain in real time, earn XP, level up and evolve it.

<img src="assets/images/logo.png" alt="Pokémon Care logo" width="40%" />

## Why

A small mobile project covering the parts most apps need: file-based navigation with auth and onboarding flows, state persisted on the device, game rules driven by elapsed time, and an animated modal sequence. Everything runs on the device; there is no backend.

## What it does

- **Sign up / log in** with an email and a password of at least 6 characters. This is a local mock: the user is stored in AsyncStorage and nothing is sent to a server.
- **Onboarding** with Professor Oak: trainer name, trainer type (boy or girl), then a starter: Bulbasaur, Charmander, Squirtle or Pikachu. The starter begins at level 5 with every stat at 100.
- **Care screen** with five stats (hunger, happiness, cleanliness, energy, health), an XP bar, a level badge and a status label (Sick, Hungry, Sad, Dirty, Tired, Happy or Normal).
- **Four care actions**, each giving XP and +2 health:

  | Action | Effect | XP |
  |---|---|---|
  | Feed | hunger +20 | 5 |
  | Play | happiness +15, energy -5 | 7 |
  | Clean | cleanliness +25 | 3 |
  | Sleep | energy +30, hunger -5 | 4 |

- **Time-based decay**: stats drain in real time (per hour: hunger 15, happiness 10, cleanliness 12, energy 8, health 3). Decay is applied when the care screen loads and then once a minute while it is open, each time for the period since it was last applied, so no stretch of time counts twice. Each of the four needs that falls below 30 costs extra health. A Pokémon left alone while the app is closed has lower stats on return.
- **Levelling** from an XP table (`src/constants/pokemon-constants.ts`) up to level 50; each level-up restores 10 points to every stat.
- **Evolution** at the canonical levels for the included lines: Bulbasaur → Ivysaur (16) → Venusaur (32), Charmander → Charmeleon (16) → Charizard (36), Squirtle → Wartortle (16) → Blastoise (36), Pikachu → Raichu (30). Reaching the level opens a modal with a flashing animation, then swaps in the evolved form's name and sprite.

## Screenshots

<p>
  <img src="assets/readme/1.jpg" alt="Register screen" width="19%" />
  <img src="assets/readme/2.jpg" alt="Welcome screen with Professor Oak" width="19%" />
  <img src="assets/readme/3.jpg" alt="Trainer name" width="19%" />
  <img src="assets/readme/5.jpg" alt="Trainer type selection" width="19%" />
  <img src="assets/readme/4.jpg" alt="Starter selection" width="19%" />
</p>
<p>
  <img src="assets/readme/6.png" alt="Care screen with an evolved Blastoise" width="30%" />
</p>

Register, welcome, name, trainer type, starter selection, and the care screen. The starter screenshot shows nine options; the code in this repository offers four.

## How it works

### Navigation

Routing uses Expo Router's file-based routes (`app/`), with typed routes enabled. `app/index.tsx` sends a signed-out user to the auth stack and a signed-in user to the tabs.

```mermaid
flowchart LR
    I[app/index] -->|no user| A["(auth) login / register"]
    I -->|user| T["(tabs) My Pokémon · Store · Profile"]
    A -->|register| O["onboarding: welcome → name → gender → starter-pokemon"]
    A -->|log in| T
    O -->|starter saved| T
```

Most route files in `app/` are thin wrappers around screen components in `screens/` and `src/modules/`; the care screen and the register screen are implemented directly in `app/`.

### State and persistence

There is no global game store. Auth state lives in a React context (`contexts/AuthContext.tsx`); everything else is read from and written to AsyncStorage by the screens:

| Key | Written by | Contents |
|---|---|---|
| `user` | AuthContext | `{ email }` |
| `@pokemon_trainer_name` | onboarding/name | trainer name |
| `@pokemon_trainer_gender` | onboarding/gender | `boy` or `girl` |
| `@pokemon_starter` | starter selection, care screen, evolution modal | the player's Pokémon: id, name, sprite, types, level, XP, five stats, `lastCaredFor`, `lastDecayAt`, evolution data |
| `@user_starter_choice` | starter selection | chosen starter id |
| `@pokemon_onboarding_completed` | starter selection (backfilled by `hooks/useProtectedRoute.ts` for older saves) | `true` once a starter is chosen; the Store and Profile tabs send the user to onboarding until it is set |

Game data is kept on the device, not per account: logging out (Profile tab) removes only `user`, so logging back in returns to the same Pokémon.

### Game logic

The rules are pure functions in `src/utils/pokemon-helpers.ts` (`calculateStatDecay`, `performCareAction`, `checkLevelUp`, `canEvolve`, `getPokemonStatus`), with the tuning numbers (decay rates, XP per action, XP table, thresholds) in `src/constants/pokemon-constants.ts`. The care screen (`app/(tabs)/index.tsx`) calls them, saves the result and opens `screens/pokemon-care/EvolutionModal.tsx` when `canEvolve` turns true. Evolution targets and levels come from the `STARTER_EVOLUTION_LEVELS` table; the evolved form's name comes from a local map and its sprite from PokeAPI's sprite repository on GitHub.

## Tech stack

- Expo SDK 52, React Native 0.76 (new architecture enabled), React 18.3
- TypeScript (strict)
- Expo Router 4 (stacks + bottom tabs, typed routes)
- AsyncStorage for persistence
- styled-components (auth, onboarding and evolution modal) and React Native `StyleSheet`
- React Native `Animated` for the evolution sequence
- `@expo/vector-icons` (Ionicons)
- Sprites from the [PokeAPI sprites](https://github.com/PokeAPI/sprites) repository

## Getting started

Requires Node.js, plus Android Studio or Xcode for a native build.

```bash
git clone https://github.com/gabrielumatch/pokemon.git
cd pokemon
npm install
```

Then:

```bash
npm run android   # expo run:android: builds and installs a development build
npm run ios       # expo run:ios (macOS + Xcode)
npm start         # expo start: starts the Metro dev server
```

`expo-dev-client` is a dependency, so `npm start` targets a development build by default. To use Expo Go instead, press `s` in the Metro terminal to switch; this works only with an Expo Go version that supports SDK 52.

`npm run lint` runs `expo lint`. Unit tests for the decay rules live in `src/utils/__tests__/`; run them once with `npx jest --watchAll=false` (`npm test` starts Jest in watch mode).

## Limitations

- Authentication is a mock: any email with a 6+ character password is accepted, and passwords are not stored or checked.
- The Store tab is a placeholder.
- Need alerts and level-up/evolution "notifications" are only written to the console; `expo-notifications` is installed but not wired up.
- `src/services/pokemon-api.service.ts` (PokeAPI client) is not used yet; starter data is hardcoded in the starter screen.

## Acknowledgements

- [PokeAPI](https://pokeapi.co/) and its [sprites repository](https://github.com/PokeAPI/sprites)
- [Expo](https://expo.dev/)

_This is a fan project and is not affiliated with Nintendo, Game Freak or The Pokémon Company._

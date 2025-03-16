# Pokémon Care

A Tamagotchi-style mobile app where you can adopt and care for your own Pokémon. Feed, play with, clean, and rest your Pokémon to keep them happy and healthy. As you care for your Pokémon, they gain experience, level up, and can even evolve!


  <img src="[https://github.com/gabrielumatch/pokemon/blob/main/assets/readme/1.jpg](https://github.com/gabrielumatch/pokemon/blob/main/assets/images/logo.png)" alt="Welcome Screen" width="20%" />


## 🌟 Features

- **Complete Care System**: Manage your Pokémon's hunger, happiness, cleanliness, energy, and overall health
- **Real-time Stat Decay**: Stats decrease over time, requiring regular attention
- **Experience & Leveling**: Earn XP through care activities, increasing your Pokémon's level
- **Evolution**: Once your Pokémon reaches the right level, experience the magic of evolution
- **Personalized Trainer Profile**: Create your own trainer with name and gender selection
- **Starter Pokémon Selection**: Choose from classic starter Pokémon to begin your journey
- **Authentication System**: Secure login and registration system

## 📱 Screenshots

<div style="display: flex; justify-content: space-between; flex-wrap: wrap;">
  <img src="https://github.com/gabrielumatch/pokemon/blob/main/assets/readme/1.jpg" alt="Welcome Screen" width="20%" />
  <img src="https://github.com/gabrielumatch/pokemon/blob/main/assets/readme/2.jpg" alt="Welcome Screen" width="20%" />
  <img src="https://github.com/gabrielumatch/pokemon/blob/main/assets/readme/3.jpg" alt="Welcome Screen" width="20%" />
  <img src="https://github.com/gabrielumatch/pokemon/blob/main/assets/readme/4.jpg" alt="Welcome Screen" width="20%" />
  <img src="https://github.com/gabrielumatch/pokemon/blob/main/assets/readme/5.jpg" alt="Welcome Screen" width="20%" />
  <img src="https://github.com/gabrielumatch/pokemon/blob/main/assets/readme/6.png" alt="Welcome Screen" width="27%" />
</div>

## 🏗️ Architecture

The app is built with a modern, maintainable architecture:

### Navigation

- **Expo Router**: File-based routing system with type safety
- **Tab Navigation**: Clean bottom tabs for switching between main app sections
- **Stack Navigation**: Smooth transitions for auth and onboarding flows

### Data Flow

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   Context   │◄────┤ Components  │────►│  AsyncStorage│
│  (Auth/Game)│     │ (UI Screens)│     │(Local Data) │
└──────┬──────┘     └─────────────┘     └─────────────┘
       │                   ▲                   ▲
       ▼                   │                   │
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   Helpers   │────►│   Hooks     │────►│ PokeAPI     │
│ (Utilities) │     │(Custom Logic│     │(External    │
└─────────────┘     │  Handlers)  │     │ Data Source)│
                    └─────────────┘     └─────────────┘
```

### Key Components

- **AuthContext**: Manages user authentication state
- **PokemonCareScreen**: Main game screen for interacting with Pokémon
- **EvolutionModal**: Handles Pokémon evolution animations and logic
- **Notification System**: Alerts for Pokémon needs and events

## 🛠️ Technologies

- **React Native**: Cross-platform mobile framework
- **Expo**: Development platform and tools
- **TypeScript**: Type-safe code
- **Expo Router**: File-based navigation
- **Styled Components**: Component-level styling
- **AsyncStorage**: Local data persistence
- **PokeAPI**: External Pokémon data source

## ⚙️ Game Mechanics

### Stat System

- **Hunger**: Decreases over time, restored by feeding
- **Happiness**: Decreases over time, increased by playing
- **Cleanliness**: Decreases over time, restored by cleaning
- **Energy**: Decreases over time, restored by sleeping
- **Health**: Overall wellbeing based on other stats

### Evolution System

- Pokémon can evolve once they reach level 10
- Evolution changes appearance and improves base stats
- Evolution chains follow canonical Pokémon progressions

## 🚀 Installation

1. Clone the repository

```bash
git clone https://github.com/yourusername/pokemon-care.git
cd pokemon-care
```

2. Install dependencies

```bash
npm install
```

3. Start the development server

```bash
npx expo start
```

4. Run on your device or emulator

- Scan the QR code with Expo Go app (Android) or Camera app (iOS)
- Or press 'a' for Android emulator or 'i' for iOS simulator

## 🎮 How to Play

1. Create an account or log in
2. Complete the onboarding process and select your starter Pokémon
3. Take care of your Pokémon by:
   - Feeding when hungry
   - Playing when sad
   - Cleaning when dirty
   - Resting when tired
4. Watch your Pokémon grow, level up and evolve!

## 📝 Future Features

- Multiple Pokémon collection
- Mini-games for more interactive play
- Pokémon trading system
- Seasonal events with special rewards
- Expanded evolution chains and more Pokémon

## 📜 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgements

- [PokeAPI](https://pokeapi.co/) for the comprehensive Pokémon data
- [Expo](https://expo.dev/) for the excellent development tools
- The Pokémon franchise for the inspiration

---

_Note: This is a fan project and is not affiliated with Nintendo or The Pokémon Company._

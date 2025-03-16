import { useState, useEffect, useCallback, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  SafeAreaView,
  ActivityIndicator,
  Alert,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Ionicons } from "@expo/vector-icons";
import {
  PokemonData,
  calculateStatDecay,
  performCareAction,
  canEvolve,
  getPokemonStatus,
  STARTER_EVOLUTION_LEVELS,
} from "@/src/utils/pokemon-helpers";
import { EXPERIENCE_PER_LEVEL } from "@/src/constants/pokemon-constants";
import EvolutionModal from "@/screens/pokemon-care/EvolutionModal";
import {
  requestNotificationPermissions,
  checkLowStats,
  notifyLevelUp,
  notifyEvolutionAvailable,
  notifyEvolution,
  scheduleReminder,
} from "@/src/utils/notification-helpers";

// Calculate the width percentage for the experience progress bar
const getExpBarWidth = (pokemon: PokemonData): number => {
  // If pokemon level is at max, return 100%
  if (pokemon.level >= EXPERIENCE_PER_LEVEL.length - 1) {
    return 100;
  }

  // Get XP required for the next level
  const currentLevelXp = EXPERIENCE_PER_LEVEL[pokemon.level - 1] || 0;
  const nextLevelXp = EXPERIENCE_PER_LEVEL[pokemon.level];
  const xpForCurrentLevel = nextLevelXp - currentLevelXp;

  // Calculate how much XP we've earned toward the next level
  const xpProgress = pokemon.experience - currentLevelXp;

  // Calculate the percentage (0-100)
  const percentage = Math.min(
    100,
    Math.max(0, (xpProgress / xpForCurrentLevel) * 100)
  );

  console.log(
    `[XP BAR] Level ${
      pokemon.level
    }: ${xpProgress}/${xpForCurrentLevel} (${percentage.toFixed(1)}%)`
  );

  return percentage;
};

export default function PokemonCareScreen() {
  const [pokemon, setPokemon] = useState<PokemonData | null>(null);
  const [loading, setLoading] = useState(true);
  const [showEvolutionModal, setShowEvolutionModal] = useState(false);
  // Add ref to track if an update is already in progress
  const isUpdatingRef = useRef(false);
  const pokemonRef = useRef<PokemonData | null>(null);

  // Load Pokémon data when the component mounts
  useEffect(() => {
    loadPokemon();
  }, []);

  // Keep a reference to the current Pokemon state
  useEffect(() => {
    pokemonRef.current = pokemon;
  }, [pokemon]);

  // Set up interval to update stats every minute (separated from immediate update)
  useEffect(() => {
    if (!pokemon) return;

    // Set up interval for periodic updates
    const intervalId = setInterval(() => {
      if (!isUpdatingRef.current) {
        console.log("Interval tick: applying stat decay");
        updatePokemonStats();
      }
    }, 60000); // Every minute (use 10000 for testing)

    return () => clearInterval(intervalId);
  }, []); // No dependencies - interval set up once when component mounts

  // Update the useEffect that sets up notifications to be simpler
  useEffect(() => {
    // Just log that notifications would be set up
    console.log(
      "Pokemon Care screen mounted - notifications would be set up here"
    );

    // Optionally show a welcome message
    setTimeout(() => {
      console.log(
        "🔔 WELCOME: Welcome to Pokémon Care! Take good care of your Pokémon. Their stats will decrease over time!"
      );
    }, 1000);
  }, []);

  // Update Pokémon stats based on time elapsed
  const updatePokemonStats = useCallback(() => {
    const currentPokemon = pokemonRef.current;
    if (!currentPokemon || isUpdatingRef.current) return;

    isUpdatingRef.current = true;
    console.log("Updating Pokemon stats, decay applied");

    const updatedPokemon = calculateStatDecay(currentPokemon);
    setPokemon(updatedPokemon);
    savePokemon(updatedPokemon).finally(() => {
      isUpdatingRef.current = false;
    });
  }, []);

  // Load Pokémon data from AsyncStorage
  const loadPokemon = async () => {
    try {
      const pokemonData = await AsyncStorage.getItem("@pokemon_starter");

      if (pokemonData) {
        const parsedPokemon = JSON.parse(pokemonData) as PokemonData;

        // Apply stat decay based on time since last cared for
        const updatedPokemon = calculateStatDecay(parsedPokemon);
        setPokemon(updatedPokemon);
        savePokemon(updatedPokemon);
      } else {
        console.error("No Pokemon data found in storage");
      }
    } catch (error) {
      console.error("Error loading Pokemon:", error);
    } finally {
      setLoading(false);
    }
  };

  // Save Pokémon data to AsyncStorage
  const savePokemon = async (pokemonData: PokemonData) => {
    try {
      await AsyncStorage.setItem(
        "@pokemon_starter",
        JSON.stringify(pokemonData)
      );
    } catch (error) {
      console.error("Error saving Pokemon:", error);
    }
  };

  // Handle care actions (feed, play, clean, sleep)
  const handleAction = async (action: "feed" | "play" | "clean" | "sleep") => {
    if (!pokemon) return;

    console.log(
      `[ACTION] Performing ${action} on ${pokemon.name} (Level ${pokemon.level})`
    );

    // Update Pokémon stats based on action
    const updatedPokemon = performCareAction(pokemon, action);
    setPokemon(updatedPokemon);
    await savePokemon(updatedPokemon);

    console.log(
      `[ACTION] After ${action}, new XP: ${updatedPokemon.experience}, Level: ${updatedPokemon.level}`
    );

    // Check if level up occurred
    if (updatedPokemon.level > pokemon.level) {
      console.log(
        `Level up occurred: ${pokemon.level} -> ${updatedPokemon.level}`
      );
      notifyLevelUp(updatedPokemon, pokemon.level);

      // Check if Pokemon can evolve after level up
      if (canEvolve(updatedPokemon)) {
        console.log(
          `${updatedPokemon.name} can evolve at level ${updatedPokemon.level}!`
        );
        notifyEvolutionAvailable(updatedPokemon);
        setShowEvolutionModal(true);
      }
    }

    // Check for low stats
    checkLowStats(updatedPokemon);
  };

  // Handle evolution completion
  const handleEvolutionComplete = async (evolvedPokemon: any) => {
    const originalPokemon = pokemon;
    setPokemon(evolvedPokemon);
    await savePokemon(evolvedPokemon);

    // Notify about successful evolution - now synchronous
    notifyEvolution(originalPokemon, evolvedPokemon);
  };

  // Render loading indicator
  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#ee6b2f" />
      </View>
    );
  }

  // Render error message if no Pokémon found
  if (!pokemon) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>
          No Pokémon found. Please restart the app and choose a starter Pokémon.
        </Text>
      </View>
    );
  }

  // Get status message based on Pokémon stats
  const statusMessage = getPokemonStatus(pokemon);

  // Main render
  return (
    <SafeAreaView style={styles.container}>
      {/* Status and level */}
      <View style={styles.header}>
        <View style={styles.levelContainer}>
          <Text style={styles.levelText}>LVL {pokemon.level}</Text>
        </View>
        <View style={styles.statusContainer}>
          <Text style={styles.statusText}>{statusMessage}</Text>
        </View>
      </View>

      {/* Pokémon display */}
      <View style={styles.pokemonContainer}>
        <Image source={{ uri: pokemon.sprite }} style={styles.pokemonSprite} />
        <Text style={styles.pokemonName}>{pokemon.name}</Text>
      </View>

      {/* Stats */}
      <View style={styles.statsContainer}>
        <View style={styles.statRow}>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Hunger</Text>
            <View style={styles.statBarContainer}>
              <View
                style={[
                  styles.statBar,
                  { width: `${pokemon.hunger}%`, backgroundColor: "#FF5722" },
                ]}
              />
            </View>
            <Text style={styles.statValue}>{Math.round(pokemon.hunger)}%</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Happiness</Text>
            <View style={styles.statBarContainer}>
              <View
                style={[
                  styles.statBar,
                  {
                    width: `${pokemon.happiness}%`,
                    backgroundColor: "#FFEB3B",
                  },
                ]}
              />
            </View>
            <Text style={styles.statValue}>
              {Math.round(pokemon.happiness)}%
            </Text>
          </View>
        </View>
        <View style={styles.statRow}>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Cleanliness</Text>
            <View style={styles.statBarContainer}>
              <View
                style={[
                  styles.statBar,
                  {
                    width: `${pokemon.cleanliness}%`,
                    backgroundColor: "#2196F3",
                  },
                ]}
              />
            </View>
            <Text style={styles.statValue}>
              {Math.round(pokemon.cleanliness)}%
            </Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Energy</Text>
            <View style={styles.statBarContainer}>
              <View
                style={[
                  styles.statBar,
                  { width: `${pokemon.energy}%`, backgroundColor: "#4CAF50" },
                ]}
              />
            </View>
            <Text style={styles.statValue}>{Math.round(pokemon.energy)}%</Text>
          </View>
        </View>
        <View style={styles.statRow}>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Health</Text>
            <View style={styles.statBarContainer}>
              <View
                style={[
                  styles.statBar,
                  { width: `${pokemon.health}%`, backgroundColor: "#F44336" },
                ]}
              />
            </View>
            <Text style={styles.statValue}>{Math.round(pokemon.health)}%</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Experience</Text>
            <View style={styles.statBarContainer}>
              <View
                style={[
                  styles.statBar,
                  {
                    width: `${getExpBarWidth(pokemon)}%`,
                    backgroundColor: "#9C27B0",
                  },
                ]}
              />
            </View>
            <Text style={styles.statValue}>
              {pokemon.level >= EXPERIENCE_PER_LEVEL.length - 1
                ? `MAX LEVEL`
                : `${pokemon.experience}/${
                    EXPERIENCE_PER_LEVEL[pokemon.level]
                  } XP`}
            </Text>
          </View>
        </View>
      </View>

      {/* Actions */}
      <View style={styles.actionsContainer}>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => handleAction("feed")}
        >
          <Ionicons name="fast-food" size={32} color="#FF5722" />
          <Text style={styles.actionText}>Feed</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => handleAction("play")}
        >
          <Ionicons name="game-controller" size={32} color="#FFEB3B" />
          <Text style={styles.actionText}>Play</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => handleAction("clean")}
        >
          <Ionicons name="water" size={32} color="#2196F3" />
          <Text style={styles.actionText}>Clean</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => handleAction("sleep")}
        >
          <Ionicons name="bed" size={32} color="#4CAF50" />
          <Text style={styles.actionText}>Sleep</Text>
        </TouchableOpacity>
      </View>

      {/* Debug section */}
      {/* <TouchableOpacity
        style={styles.debugButton}
        onPress={() => {
          console.log("==== DEBUG INFO ====");
          console.log(`Pokémon: ${pokemon.name} (ID: ${pokemon.id})`);
          console.log(`Level: ${pokemon.level}, XP: ${pokemon.experience}`);
          console.log(`Evolution Stage: ${pokemon.evolutionStage || 0}`);
          console.log(`Evolution Details:`, pokemon.evolutionDetails);
          console.log(`Legacy evolvesTo: ${pokemon.evolvesTo}`);
          console.log(`Can evolve: ${canEvolve(pokemon)}`);

          // Check starter evolution data
          const starter = STARTER_EVOLUTION_LEVELS[pokemon.id];
          if (starter) {
            console.log(`Standard evolution data: ${JSON.stringify(starter)}`);
            console.log(`Should evolve at level: ${starter.minLevel}`);
          } else {
            console.log("No standard evolution data found for this Pokémon ID");
          }

          // Force evolution modal for testing
          if (pokemon.level >= 10) {
            console.log("DEBUG: Forcing evolution modal to open");
            setShowEvolutionModal(true);
          }
        }}
      >
        <Text style={styles.debugButtonText}>Debug Evolution</Text>
      </TouchableOpacity> */}

      {/* Evolution Modal */}
      {pokemon && (
        <EvolutionModal
          visible={showEvolutionModal}
          pokemon={pokemon}
          onClose={() => setShowEvolutionModal(false)}
          onEvolutionComplete={handleEvolutionComplete}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  errorText: {
    fontSize: 16,
    textAlign: "center",
    color: "#F44336",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  levelContainer: {
    backgroundColor: "#ee6b2f",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
  },
  levelText: {
    color: "#fff",
    fontWeight: "bold",
  },
  statusContainer: {
    backgroundColor: "#3a5da8",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
  },
  statusText: {
    color: "#fff",
    fontWeight: "bold",
  },
  pokemonContainer: {
    alignItems: "center",
    marginVertical: 20,
  },
  pokemonSprite: {
    width: 200,
    height: 200,
    resizeMode: "contain",
  },
  pokemonName: {
    fontSize: 24,
    fontWeight: "bold",
    textTransform: "capitalize",
  },
  statsContainer: {
    paddingHorizontal: 20,
  },
  statRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  statItem: {
    flex: 1,
    marginHorizontal: 5,
  },
  statLabel: {
    fontSize: 14,
    marginBottom: 5,
  },
  statBarContainer: {
    height: 10,
    backgroundColor: "#e0e0e0",
    borderRadius: 5,
    overflow: "hidden",
  },
  statBar: {
    height: "100%",
    borderRadius: 5,
  },
  statValue: {
    fontSize: 12,
    marginTop: 2,
    textAlign: "right",
  },
  actionsContainer: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    paddingVertical: 20,
    marginTop: 10,
  },
  actionButton: {
    alignItems: "center",
    padding: 10,
  },
  actionText: {
    marginTop: 5,
  },
  debugButton: {
    alignItems: "center",
    padding: 10,
    backgroundColor: "#9C27B0",
    borderRadius: 15,
    marginTop: 10,
  },
  debugButtonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});

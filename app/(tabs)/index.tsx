import { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  SafeAreaView,
  ActivityIndicator,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Ionicons } from "@expo/vector-icons";

interface PokemonData {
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
}

export default function PokemonCareScreen() {
  const [pokemon, setPokemon] = useState<PokemonData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPokemon();
  }, []);

  const loadPokemon = async () => {
    try {
      const pokemonData = await AsyncStorage.getItem("@pokemon_starter");

      if (pokemonData) {
        const parsedPokemon = JSON.parse(pokemonData) as PokemonData;
        setPokemon(parsedPokemon);
      } else {
        console.error("No Pokemon data found in storage");
      }
    } catch (error) {
      console.error("Error loading Pokemon:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAction = (action: "feed" | "play" | "clean" | "sleep") => {
    if (!pokemon) return;

    const updatedStats: PokemonData = { ...pokemon };

    switch (action) {
      case "feed":
        updatedStats.hunger = Math.min(100, updatedStats.hunger + 25);
        break;
      case "play":
        updatedStats.happiness = Math.min(100, updatedStats.happiness + 25);
        break;
      case "clean":
        updatedStats.cleanliness = Math.min(100, updatedStats.cleanliness + 25);
        break;
      case "sleep":
        updatedStats.energy = Math.min(100, updatedStats.energy + 25);
        break;
    }

    updatedStats.lastCaredFor = new Date().toISOString();

    // Calculate health (average of all stats)
    updatedStats.health =
      (updatedStats.hunger +
        updatedStats.happiness +
        updatedStats.cleanliness +
        updatedStats.energy) /
      4;

    AsyncStorage.setItem("@pokemon_starter", JSON.stringify(updatedStats));
    setPokemon(updatedStats);
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#ee6b2f" />
      </View>
    );
  }

  if (!pokemon) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>No Pokémon found!</Text>
        <Text>Please complete the onboarding process first.</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.pokemonName}>{pokemon.name}</Text>
        <Text style={styles.pokemonLevel}>Lv. {pokemon.level}</Text>
      </View>

      <View style={styles.imageContainer}>
        <Image source={{ uri: pokemon.sprite }} style={styles.pokemonImage} />
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statRow}>
          <Text style={styles.statLabel}>Hunger</Text>
          <View style={styles.statBar}>
            <View
              style={[
                styles.statFill,
                { width: `${pokemon.hunger}%`, backgroundColor: "#F5A623" },
              ]}
            />
          </View>
          <Text style={styles.statValue}>{Math.round(pokemon.hunger)}%</Text>
        </View>

        <View style={styles.statRow}>
          <Text style={styles.statLabel}>Happiness</Text>
          <View style={styles.statBar}>
            <View
              style={[
                styles.statFill,
                { width: `${pokemon.happiness}%`, backgroundColor: "#F8E71C" },
              ]}
            />
          </View>
          <Text style={styles.statValue}>{Math.round(pokemon.happiness)}%</Text>
        </View>

        <View style={styles.statRow}>
          <Text style={styles.statLabel}>Cleanliness</Text>
          <View style={styles.statBar}>
            <View
              style={[
                styles.statFill,
                {
                  width: `${pokemon.cleanliness}%`,
                  backgroundColor: "#7ED321",
                },
              ]}
            />
          </View>
          <Text style={styles.statValue}>
            {Math.round(pokemon.cleanliness)}%
          </Text>
        </View>

        <View style={styles.statRow}>
          <Text style={styles.statLabel}>Energy</Text>
          <View style={styles.statBar}>
            <View
              style={[
                styles.statFill,
                { width: `${pokemon.energy}%`, backgroundColor: "#4A90E2" },
              ]}
            />
          </View>
          <Text style={styles.statValue}>{Math.round(pokemon.energy)}%</Text>
        </View>

        <View style={styles.statRow}>
          <Text style={styles.statLabel}>Health</Text>
          <View style={styles.statBar}>
            <View
              style={[
                styles.statFill,
                { width: `${pokemon.health}%`, backgroundColor: "#D0021B" },
              ]}
            />
          </View>
          <Text style={styles.statValue}>{Math.round(pokemon.health)}%</Text>
        </View>
      </View>

      <View style={styles.actionsContainer}>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => handleAction("feed")}
        >
          <Ionicons name="fast-food" size={24} color="#ee6b2f" />
          <Text style={styles.actionText}>Feed</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => handleAction("play")}
        >
          <Ionicons name="game-controller" size={24} color="#ee6b2f" />
          <Text style={styles.actionText}>Play</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => handleAction("clean")}
        >
          <Ionicons name="water" size={24} color="#ee6b2f" />
          <Text style={styles.actionText}>Clean</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => handleAction("sleep")}
        >
          <Ionicons name="bed" size={24} color="#ee6b2f" />
          <Text style={styles.actionText}>Sleep</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    padding: 20,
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
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
  header: {
    alignItems: "center",
    marginBottom: 20,
  },
  pokemonName: {
    fontSize: 24,
    fontWeight: "bold",
    textTransform: "capitalize",
  },
  pokemonLevel: {
    fontSize: 18,
    color: "#666",
  },
  imageContainer: {
    alignItems: "center",
    marginBottom: 20,
  },
  pokemonImage: {
    width: 200,
    height: 200,
    resizeMode: "contain",
  },
  statsContainer: {
    marginBottom: 20,
  },
  statRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  statLabel: {
    width: 100,
    fontSize: 16,
  },
  statBar: {
    flex: 1,
    height: 15,
    backgroundColor: "#e0e0e0",
    borderRadius: 7.5,
    overflow: "hidden",
  },
  statFill: {
    height: "100%",
  },
  statValue: {
    width: 50,
    textAlign: "right",
    marginLeft: 10,
  },
  actionsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 15,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
  },
  actionButton: {
    alignItems: "center",
    justifyContent: "center",
    width: "22%",
  },
  actionText: {
    marginTop: 5,
    fontSize: 12,
  },
});

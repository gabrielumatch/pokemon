import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
} from "react-native";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  PokemonData,
  STARTER_EVOLUTION_LEVELS,
} from "@/src/utils/pokemon-helpers";

// Starter Pokémon options with their data
const STARTER_POKEMON = [
  {
    id: 1,
    name: "Bulbasaur",
    types: ["grass", "poison"],
    sprite:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png",
    description:
      "A strange seed was planted on its back at birth. The plant sprouts and grows with this Pokémon.",
  },
  {
    id: 4,
    name: "Charmander",
    types: ["fire"],
    sprite:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/4.png",
    description:
      "It has a preference for hot things. When it rains, steam is said to spout from the tip of its tail.",
  },
  {
    id: 7,
    name: "Squirtle",
    types: ["water"],
    sprite:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/7.png",
    description:
      "When it retracts its long neck into its shell, it squirts out water with vigorous force.",
  },
  {
    id: 25,
    name: "Pikachu",
    types: ["electric"],
    sprite:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png",
    description:
      "Pikachu that can generate powerful electricity have cheek sacs that are extra soft and super stretchy.",
  },
];

// Type colors for badges
const TYPE_COLORS: Record<string, string> = {
  normal: "#A8A77A",
  fire: "#EE8130",
  water: "#6390F0",
  electric: "#F7D02C",
  grass: "#7AC74C",
  ice: "#96D9D6",
  fighting: "#C22E28",
  poison: "#A33EA1",
  ground: "#E2BF65",
  flying: "#A98FF3",
  psychic: "#F95587",
  bug: "#A6B91A",
  rock: "#B6A136",
  ghost: "#735797",
  dragon: "#6F35FC",
  dark: "#705746",
  steel: "#B7B7CE",
  fairy: "#D685AD",
};

// Debug function to log evolution details
const logEvolutionDetails = () => {
  console.log("[STARTER SELECTION] Evolution details for starter Pokémon:");

  STARTER_POKEMON.forEach((pokemon) => {
    const evolutionDetails = STARTER_EVOLUTION_LEVELS[pokemon.id];

    if (evolutionDetails) {
      console.log(`${pokemon.name} (ID: ${pokemon.id}): 
        • Evolves to: ID ${evolutionDetails.evolvesTo} at level ${
        evolutionDetails.minLevel
      }
        • Next evolution details: ${JSON.stringify(
          (evolutionDetails.evolvesTo !== null &&
            STARTER_EVOLUTION_LEVELS[evolutionDetails.evolvesTo]) ||
            "None"
        )}`);
    } else {
      console.log(
        `${pokemon.name} (ID: ${pokemon.id}): No evolution data found!`
      );
    }
  });
};

export default function StarterPokemonSelection() {
  const [selectedPokemon, setSelectedPokemon] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  // Log evolution details when component mounts
  useEffect(() => {
    logEvolutionDetails();
  }, []);

  const handleSelectPokemon = (id: number) => {
    setSelectedPokemon(id);
    console.log(`[STARTER SELECTION] Selected Pokémon #${id}`);
    const pokemon = STARTER_POKEMON.find((p) => p.id === id);
    if (pokemon) {
      console.log(
        `[STARTER SELECTION] ${pokemon.name} selected, evolution details:`,
        STARTER_EVOLUTION_LEVELS[id]
      );
    }
  };

  const handleConfirmSelection = async () => {
    if (selectedPokemon === null) return;

    setLoading(true);

    try {
      // Get the selected Pokémon data
      const pokemon = STARTER_POKEMON.find((p) => p.id === selectedPokemon);

      if (!pokemon) {
        throw new Error("Selected Pokémon not found");
      }

      // Get evolution details from our evolution data
      const evolutionDetails = STARTER_EVOLUTION_LEVELS[pokemon.id];

      // Create the player's Pokémon data
      const playerPokemon: PokemonData = {
        id: pokemon.id,
        name: pokemon.name,
        sprite: pokemon.sprite,
        types: pokemon.types,
        level: 5, // Start at level 5
        experience: 0,
        hunger: 100, // Start with full stats
        happiness: 100,
        cleanliness: 100,
        energy: 100,
        health: 100,
        lastCaredFor: new Date().toISOString(),
        evolvesTo: evolutionDetails?.evolvesTo || null,
        evolutionStage: 0, // Base form
        evolutionDetails, // Add the evolution details
      };

      // Save the starter Pokémon to AsyncStorage
      await AsyncStorage.setItem(
        "@pokemon_starter",
        JSON.stringify(playerPokemon)
      );

      // Also save user's selection of chosen starter
      await AsyncStorage.setItem(
        "@user_starter_choice",
        String(selectedPokemon)
      );

      // Mark onboarding as done so the protected tabs stop redirecting here
      await AsyncStorage.setItem("@pokemon_onboarding_completed", "true");

      // Navigate to the main app (tabs)
      router.replace("/(tabs)");
    } catch (error) {
      console.error("Error saving starter Pokémon:", error);
      // In a real app, show an error message to the user
    } finally {
      setLoading(false);
    }
  };

  const renderPokemonCard = ({
    item,
  }: {
    item: (typeof STARTER_POKEMON)[number];
  }) => {
    const isSelected = selectedPokemon === item.id;
    return (
      <TouchableOpacity
        style={[styles.pokemonCard, isSelected && styles.selectedPokemonCard]}
        onPress={() => handleSelectPokemon(item.id)}
      >
        <Image source={{ uri: item.sprite }} style={styles.pokemonImage} />
        <Text style={styles.pokemonName}>{item.name}</Text>
        <View style={styles.typeContainer}>
          {item.types.map((type) => (
            <View
              key={type}
              style={[
                styles.typeTag,
                { backgroundColor: TYPE_COLORS[type] || "#999" },
              ]}
            >
              <Text style={styles.typeText}>{type}</Text>
            </View>
          ))}
        </View>
        <Text style={styles.pokemonDescription}>{item.description}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Choose Your Partner</Text>
        <Text style={styles.subtitle}>
          This Pokémon will be your companion on your journey
        </Text>

        <FlatList
          data={STARTER_POKEMON}
          renderItem={renderPokemonCard}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.pokemonList}
        />

        <TouchableOpacity
          style={[
            styles.button,
            selectedPokemon === null && styles.disabledButton,
          ]}
          onPress={handleConfirmSelection}
          disabled={selectedPokemon === null || loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>I Choose You!</Text>
          )}
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  content: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#ee6b2f",
    textAlign: "center",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: "#3a5da8",
    textAlign: "center",
    marginBottom: 30,
  },
  pokemonList: {
    paddingBottom: 20,
  },
  pokemonCard: {
    backgroundColor: "#f8f8f8",
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    alignItems: "center",
    borderWidth: 2,
    borderColor: "transparent",
  },
  selectedPokemonCard: {
    borderColor: "#ee6b2f",
    backgroundColor: "#fff9f2",
  },
  pokemonImage: {
    width: 120,
    height: 120,
    resizeMode: "contain",
  },
  pokemonName: {
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 10,
    marginBottom: 5,
  },
  typeContainer: {
    flexDirection: "row",
    marginBottom: 10,
  },
  typeTag: {
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 10,
    marginHorizontal: 3,
  },
  typeText: {
    color: "white",
    fontWeight: "bold",
    textTransform: "capitalize",
  },
  pokemonDescription: {
    textAlign: "center",
    color: "#666",
    lineHeight: 20,
  },
  button: {
    backgroundColor: "#ee6b2f",
    paddingVertical: 15,
    borderRadius: 30,
    marginTop: 10,
    alignItems: "center",
  },
  disabledButton: {
    backgroundColor: "#ccc",
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});

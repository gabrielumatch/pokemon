import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  StyleSheet,
  Animated,
  Image,
} from "react-native";
import {
  PokemonData,
  STARTER_EVOLUTION_LEVELS,
  EvolutionDetail,
} from "@/src/utils/pokemon-helpers";
import AsyncStorage from "@react-native-async-storage/async-storage";
import styled from "styled-components/native";

// Animation component for the evolution flash effect
const FlashAnimation = styled(Animated.View)`
  width: 280px;
  height: 280px;
  background-color: white;
  border-radius: 140px;
  position: absolute;
  z-index: 1;
`;

interface EvolutionModalProps {
  visible: boolean;
  pokemon: PokemonData;
  onClose: () => void;
  onEvolutionComplete: (evolvedPokemon: PokemonData) => void;
}

export default function EvolutionModal({
  visible,
  pokemon,
  onClose,
  onEvolutionComplete,
}: EvolutionModalProps) {
  const [phase, setPhase] = useState<"initial" | "evolving" | "complete">(
    "initial"
  );
  const [evolvedPokemon, setEvolvedPokemon] = useState<PokemonData | null>(
    null
  );
  const flashOpacity = new Animated.Value(0);

  useEffect(() => {
    if (visible) {
      setPhase("initial");
      fetchEvolutionData();
    }
  }, [visible, pokemon]);

  // Start the evolution animation when entering the evolving phase
  useEffect(() => {
    if (phase === "evolving") {
      animateEvolution();
    }
  }, [phase]);

  const fetchEvolutionData = async () => {
    try {
      // Get the evolution details based on the Pokémon's ID
      const evolutionInfo: EvolutionDetail | null =
        pokemon.evolutionDetails ||
        STARTER_EVOLUTION_LEVELS[pokemon.id] ||
        null;

      if (!evolutionInfo || !evolutionInfo.evolvesTo) {
        console.error("No evolution data found for this Pokémon");
        onClose();
        return;
      }

      // Get next evolution ID
      const nextEvolutionId = evolutionInfo.evolvesTo;

      // Get the next evolution's details
      const nextEvolutionDetails = STARTER_EVOLUTION_LEVELS[nextEvolutionId];

      // For a full app, you would fetch actual data from the PokeAPI
      // For now, we'll construct the evolved Pokémon with the known evolution ID

      // Create the evolved Pokémon
      const evolved: PokemonData = {
        ...pokemon,
        id: nextEvolutionId,
        name: getPokemonNameById(nextEvolutionId),
        level: pokemon.level,
        sprite: pokemon.sprite.replace(`${pokemon.id}`, `${nextEvolutionId}`),
        evolutionStage: (pokemon.evolutionStage || 0) + 1,
        // Update with next evolution details if available
        evolutionDetails: nextEvolutionDetails || undefined,
        evolvesTo: nextEvolutionDetails?.evolvesTo || null,
      };

      setEvolvedPokemon(evolved);

      // Start evolution animation after a short delay
      setTimeout(() => {
        setPhase("evolving");
      }, 1000);
    } catch (error) {
      console.error("Error fetching evolution data:", error);
      onClose();
    }
  };

  // Helper function to get Pokémon name from ID (simplified)
  const getPokemonNameById = (id: number): string => {
    const pokemonNames: { [key: number]: string } = {
      1: "Bulbasaur",
      2: "Ivysaur",
      3: "Venusaur",
      4: "Charmander",
      5: "Charmeleon",
      6: "Charizard",
      7: "Squirtle",
      8: "Wartortle",
      9: "Blastoise",
      25: "Pikachu",
      26: "Raichu",
      133: "Eevee",
      134: "Vaporeon",
      135: "Jolteon",
      136: "Flareon",
    };

    return pokemonNames[id] || `Pokémon #${id}`;
  };

  const animateEvolution = () => {
    // Create a flashing animation sequence
    Animated.sequence([
      Animated.timing(flashOpacity, {
        toValue: 0.8,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(flashOpacity, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(flashOpacity, {
        toValue: 0.8,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(flashOpacity, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(flashOpacity, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start(() => {
      // Animation complete, show evolved Pokemon
      setTimeout(() => {
        setPhase("complete");
      }, 500);
    });
  };

  const completeEvolution = async () => {
    if (!evolvedPokemon) return;

    try {
      // Save the evolved Pokemon to storage
      await AsyncStorage.setItem(
        "@pokemon_starter",
        JSON.stringify(evolvedPokemon)
      );

      // Pass the evolved pokemon back to the parent component
      onEvolutionComplete(evolvedPokemon);

      // Close the modal
      onClose();
    } catch (error) {
      console.error("Error saving evolved Pokemon:", error);
    }
  };

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          {phase === "initial" && (
            <>
              <Text style={styles.title}>What?</Text>
              <Text style={styles.message}>
                {pokemon.name.toUpperCase()} is evolving!
              </Text>
              <Image
                source={{ uri: pokemon.sprite }}
                style={styles.pokemonImage}
              />
              <TouchableOpacity
                style={styles.button}
                onPress={() => setPhase("evolving")}
              >
                <Text style={styles.buttonText}>Continue</Text>
              </TouchableOpacity>
            </>
          )}

          {phase === "evolving" && (
            <View style={styles.evolutionContainer}>
              <FlashAnimation style={{ opacity: flashOpacity }} />
              <Image
                source={{ uri: pokemon.sprite }}
                style={[styles.pokemonImage, { zIndex: 0 }]}
              />
              <Text style={styles.evolutionText}>Evolving...</Text>
            </View>
          )}

          {phase === "complete" && evolvedPokemon && (
            <>
              <Text style={styles.title}>Congratulations!</Text>
              <Text style={styles.message}>
                Your {pokemon.name.toUpperCase()} evolved into{" "}
                {evolvedPokemon.name.toUpperCase()}!
              </Text>
              <Image
                source={{ uri: evolvedPokemon.sprite }}
                style={styles.pokemonImage}
              />
              <TouchableOpacity
                style={styles.button}
                onPress={completeEvolution}
              >
                <Text style={styles.buttonText}>Awesome!</Text>
              </TouchableOpacity>
            </>
          )}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 30,
    alignItems: "center",
    width: "85%",
    maxWidth: 400,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#ee6b2f",
    marginBottom: 10,
  },
  message: {
    fontSize: 18,
    textAlign: "center",
    marginBottom: 20,
    color: "#333",
  },
  pokemonImage: {
    width: 200,
    height: 200,
    resizeMode: "contain",
    marginVertical: 10,
  },
  button: {
    backgroundColor: "#ee6b2f",
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 30,
    marginTop: 20,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  evolutionContainer: {
    justifyContent: "center",
    alignItems: "center",
    marginVertical: 20,
    height: 280,
  },
  evolutionText: {
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 20,
  },
});

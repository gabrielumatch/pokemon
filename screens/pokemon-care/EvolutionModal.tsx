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
import { PokemonData } from "@/src/utils/pokemon-helpers";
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
    if (!pokemon.evolvesTo) return;

    try {
      // Determine the current evolution stage (default to 0 if not set)
      const currentStage = pokemon.evolutionStage || 0;

      // Determine if this is the first or second evolution
      const newStage = currentStage + 1;

      // For final evolution (stage 2), we might not have another evolution target
      const nextEvolution = newStage >= 2 ? null : pokemon.evolvesTo;

      // Create the evolved Pokemon with updated evolution stage
      const evolved: PokemonData = {
        ...pokemon,
        id: pokemon.evolvesTo,
        name: `Evolved ${pokemon.name}`, // In a real app, get actual evolved name
        level: pokemon.level,
        sprite: pokemon.sprite.replace(`${pokemon.id}`, `${pokemon.evolvesTo}`), // Assumes sprite URLs follow a pattern
        evolvesTo: nextEvolution, // Set next evolution target or null if final form
        evolutionStage: newStage, // Update the evolution stage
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

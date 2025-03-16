import { useState, useEffect } from "react";
import { ActivityIndicator, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { fetchGen1Pokemon } from "@/src/services/pokemon-api.service";
import { StarterPokemon } from "@/src/types/pokemon.types";
import {
  Container,
  Title,
  Subtitle,
  PokemonGrid,
  PokemonOption,
  PokemonImage,
  PokemonName,
  TypeBadgesContainer,
  TypeBadge,
  TypeBadgeText,
  NextButton,
  NextButtonText,
  ProgressBar,
  ProgressDot,
  ErrorText,
  LoadingContainer,
} from "./starter-pokemon.styles";

export default function StarterPokemonScreen() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [pokemonList, setPokemonList] = useState<StarterPokemon[]>([]);
  const [selectedPokemon, setSelectedPokemon] = useState<StarterPokemon | null>(
    null
  );

  useEffect(() => {
    const loadPokemon = async () => {
      try {
        setLoading(true);
        const pokemon = await fetchGen1Pokemon();
        setPokemonList(pokemon);
      } catch (err) {
        setError("Failed to load Pokémon. Please try again.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadPokemon();
  }, []);

  const handleSelectPokemon = (pokemon: StarterPokemon) => {
    setSelectedPokemon(pokemon);
    setError("");
  };

  const handleComplete = async () => {
    if (!selectedPokemon) {
      setError("Please select a Pokémon to continue");
      return;
    }

    try {
      // Save the selected Pokémon to AsyncStorage
      await AsyncStorage.setItem(
        "@pokemon_starter",
        JSON.stringify({
          id: selectedPokemon.id,
          name: selectedPokemon.name,
          sprite: selectedPokemon.sprite,
          types: selectedPokemon.types,
          level: 1,
          experience: 0,
          hunger: 100,
          happiness: 100,
          cleanliness: 100,
          energy: 100,
          health: 100,
          lastCaredFor: new Date().toISOString(),
        })
      );

      // Mark onboarding as completed
      await AsyncStorage.setItem("@pokemon_onboarding_completed", "true");

      console.log("Onboarding completed, redirecting to main app");

      // Navigate to the main app
      router.replace("/(tabs)");
    } catch (err) {
      setError("Could not save your selection. Please try again.");
      console.error(err);
    }
  };

  if (loading) {
    return (
      <LoadingContainer>
        <StatusBar style="dark" />
        <ActivityIndicator size="large" color="#ee6b2f" />
      </LoadingContainer>
    );
  }

  return (
    <Container>
      <StatusBar style="dark" />
      <Title>Choose Your Pokémon</Title>
      <Subtitle>Select your first Pokémon companion for your journey!</Subtitle>

      <ScrollView
        style={{ width: "100%" }}
        showsVerticalScrollIndicator={false}
      >
        <PokemonGrid>
          {pokemonList.map((pokemon) => (
            <PokemonOption
              key={pokemon.id}
              selected={selectedPokemon?.id === pokemon.id}
              onPress={() => handleSelectPokemon(pokemon)}
            >
              <PokemonImage source={{ uri: pokemon.sprite }} />
              <PokemonName>{pokemon.name}</PokemonName>
              <TypeBadgesContainer>
                {pokemon.types.map((type) => (
                  <TypeBadge key={type} type={type}>
                    <TypeBadgeText>{type}</TypeBadgeText>
                  </TypeBadge>
                ))}
              </TypeBadgesContainer>
            </PokemonOption>
          ))}
        </PokemonGrid>
      </ScrollView>

      {error ? <ErrorText>{error}</ErrorText> : null}

      <NextButton onPress={handleComplete}>
        <NextButtonText>I Choose You!</NextButtonText>
      </NextButton>

      <ProgressBar>
        <ProgressDot active={false} />
        <ProgressDot active={false} />
        <ProgressDot active={false} />
        <ProgressDot active={true} />
      </ProgressBar>
    </Container>
  );
}

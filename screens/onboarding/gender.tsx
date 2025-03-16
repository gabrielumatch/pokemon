import { useState } from "react";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  GenderContainer,
  GenderTitle,
  GenderSubtitle,
  GenderOptionsContainer,
  GenderOption,
  CharacterImage,
  GenderText,
  NextButton,
  NextButtonText,
  ProgressBar,
  ProgressDot,
  ErrorText,
} from "./gender.styles";

export default function Gender() {
  const router = useRouter();
  const [selectedGender, setSelectedGender] = useState<"boy" | "girl" | null>(
    null
  );
  const [error, setError] = useState("");

  const handleSelectGender = (gender: "boy" | "girl") => {
    setSelectedGender(gender);
    setError("");
  };

  const handleComplete = async () => {
    if (!selectedGender) {
      setError("Please select your trainer type");
      return;
    }

    try {
      await AsyncStorage.setItem("@pokemon_trainer_gender", selectedGender);

      // Check if we have starter pokemon data
      const pokemonData = await AsyncStorage.getItem("@pokemon_starter");
      if (pokemonData) {
        // If we have all data, go to main app
        router.replace("/");
      } else {
        // If we don't have pokemon data, go to pokemon selection
        router.push("/onboarding/starter-pokemon");
      }
    } catch (e) {
      setError("Could not save your selection. Please try again.");
    }
  };

  return (
    <GenderContainer>
      <StatusBar style="dark" />
      <GenderTitle>Choose Your Trainer</GenderTitle>
      <GenderSubtitle>
        What type of Pokémon Trainer would you like to be?
      </GenderSubtitle>

      <GenderOptionsContainer>
        <GenderOption
          selected={selectedGender === "boy"}
          onPress={() => handleSelectGender("boy")}
        >
          <CharacterImage
            source={{
              uri: "https://archives.bulbagarden.net/media/upload/2/25/LGPE_Red.png",
            }}
          />
          <GenderText>Boy</GenderText>
        </GenderOption>

        <GenderOption
          selected={selectedGender === "girl"}
          onPress={() => handleSelectGender("girl")}
        >
          <CharacterImage
            source={{
              uri: "https://archives.bulbagarden.net/media/upload/0/04/LGPE_Green.png",
            }}
          />
          <GenderText>Girl</GenderText>
        </GenderOption>
      </GenderOptionsContainer>

      {error ? <ErrorText>{error}</ErrorText> : null}

      <NextButton onPress={handleComplete}>
        <NextButtonText>Next</NextButtonText>
      </NextButton>

      <ProgressBar>
        <ProgressDot active={false} />
        <ProgressDot active={false} />
        <ProgressDot active={true} />
        <ProgressDot active={false} />
      </ProgressBar>
    </GenderContainer>
  );
}

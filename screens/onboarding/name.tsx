import { useState } from "react";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Keyboard, TouchableWithoutFeedback } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  NameContainer,
  ProfessorImage,
  NameTitle,
  NameSubtitle,
  NameInput,
  NextButton,
  NextButtonText,
  ProgressBar,
  ProgressDot,
  ErrorText,
} from "./name.styles";

export default function Name() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const handleNext = async () => {
    if (name.trim().length < 2) {
      setError("Please enter a name with at least 2 characters");
      return;
    }

    try {
      await AsyncStorage.setItem("@pokemon_trainer_name", name.trim());

      // Check if we have gender data
      const genderData = await AsyncStorage.getItem("@pokemon_trainer_gender");
      if (genderData) {
        // Check if we have starter pokemon data
        const pokemonData = await AsyncStorage.getItem("@pokemon_starter");
        if (pokemonData) {
          // If we have all data, go to main app
          router.replace("/");
        } else {
          // If we have gender but no pokemon, go to pokemon selection
          router.push("/onboarding/starter-pokemon");
        }
      } else {
        // If we don't have gender data, go to gender selection
        router.push("/onboarding/gender");
      }
    } catch (e) {
      setError("Could not save your name. Please try again.");
    }
  };

  const dismissKeyboard = () => {
    Keyboard.dismiss();
  };

  return (
    <TouchableWithoutFeedback onPress={dismissKeyboard}>
      <NameContainer>
        <StatusBar style="dark" />
        <ProfessorImage
          source={{
            uri: "https://archives.bulbagarden.net/media/upload/8/84/Professor_Oak_LGPE.png",
          }}
        />
        <NameTitle>What's your name, Trainer?</NameTitle>
        <NameSubtitle>
          I'm Professor Oak, and I'll be guiding you on your Pokémon journey!
        </NameSubtitle>
        <NameInput
          placeholder="Enter your name"
          value={name}
          onChangeText={setName}
          maxLength={12}
          autoFocus
        />
        {error ? <ErrorText>{error}</ErrorText> : null}
        <NextButton onPress={handleNext}>
          <NextButtonText>Next</NextButtonText>
        </NextButton>
        <ProgressBar>
          <ProgressDot active={true} />
          <ProgressDot active={false} />
          <ProgressDot active={false} />
          <ProgressDot active={false} />
        </ProgressBar>
      </NameContainer>
    </TouchableWithoutFeedback>
  );
}

import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import {
  WelcomeContainer,
  PokemonLogo,
  PokemonImage,
  WelcomeTitle,
  WelcomeText,
  NextButton,
  NextButtonText,
  ProgressBar,
  ProgressDot,
} from "./welcome.styles";

export default function Onboarding() {
  const router = useRouter();

  const handleNext = () => {
    router.push("/onboarding/name");
  };

  return (
    <WelcomeContainer>
      <StatusBar style="dark" />
      <PokemonLogo
        source={{
          uri: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/International_Pok%C3%A9mon_logo.svg/1200px-International_Pok%C3%A9mon_logo.svg.png",
        }}
      />
      <PokemonImage
        source={{
          uri: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png",
        }}
      />
      <WelcomeTitle>Welcome Trainer!</WelcomeTitle>
      <WelcomeText>
        Your adventure in the world of Pokémon is about to begin! Care for your
        Pokémon and help them grow strong.
      </WelcomeText>
      <NextButton onPress={handleNext}>
        <NextButtonText>Let's Begin!</NextButtonText>
      </NextButton>
      <ProgressBar>
        <ProgressDot active={true} />
        <ProgressDot active={false} />
        <ProgressDot active={false} />
      </ProgressBar>
    </WelcomeContainer>
  );
}

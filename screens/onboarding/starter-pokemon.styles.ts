import styled from "styled-components/native";
import { Dimensions } from "react-native";

const { width } = Dimensions.get("window");

export const Container = styled.View`
  flex: 1;
  align-items: center;
  justify-content: center;
  background-color: #f5f5f5;
  padding: 24px;
`;

export const Title = styled.Text`
  font-size: 24px;
  font-weight: bold;
  color: #1a1a1a;
  margin-bottom: 10px;
  text-align: center;
`;

export const Subtitle = styled.Text`
  font-size: 16px;
  color: #4a4a4a;
  margin-bottom: 25px;
  text-align: center;
`;

export const PokemonGrid = styled.View`
  flex-direction: row;
  flex-wrap: wrap;
  justify-content: space-evenly;
  width: 100%;
  margin-bottom: 20px;
`;

export const PokemonOption = styled.TouchableOpacity<{ selected: boolean }>`
  width: ${width * 0.28}px;
  align-items: center;
  background-color: ${(props: { selected: boolean }) =>
    props.selected ? "#f8e1d9" : "white"};
  padding: 10px;
  border-radius: 12px;
  border-width: 2px;
  border-color: ${(props: { selected: boolean }) =>
    props.selected ? "#ee6b2f" : "#dedede"};
  margin-bottom: 15px;
`;

export const PokemonImage = styled.Image`
  width: ${width * 0.2}px;
  height: ${width * 0.2}px;
  resize-mode: contain;
`;

export const PokemonName = styled.Text`
  font-size: 14px;
  font-weight: bold;
  color: #1a1a1a;
  text-transform: capitalize;
  margin-top: 5px;
  text-align: center;
`;

export const PokemonType = styled.View`
  background-color: #78c850;
  border-radius: 10px;
  padding: 3px 8px;
  margin-top: 5px;
`;

export const PokemonTypeText = styled.Text`
  font-size: 10px;
  color: white;
  text-transform: capitalize;
`;

export const NextButton = styled.TouchableOpacity`
  background-color: #ee6b2f;
  border-radius: 25px;
  padding: 15px 0;
  width: 80%;
  align-items: center;
  elevation: 3;
  shadow-color: #000;
  shadow-offset: 0px 2px;
  shadow-opacity: 0.25;
  shadow-radius: 3.84px;
  margin-top: 15px;
`;

export const NextButtonText = styled.Text`
  color: white;
  font-size: 18px;
  font-weight: bold;
`;

export const ProgressBar = styled.View`
  flex-direction: row;
  margin-top: 20px;
`;

export const ProgressDot = styled.View<{ active: boolean }>`
  width: 10px;
  height: 10px;
  border-radius: 5px;
  background-color: ${(props: { active: boolean }) =>
    props.active ? "#ee6b2f" : "#dedede"};
  margin: 0 5px;
`;

export const ErrorText = styled.Text`
  color: #d53b47;
  font-size: 14px;
  margin-bottom: 15px;
  text-align: center;
`;

export const LoadingContainer = styled.View`
  flex: 1;
  justify-content: center;
  align-items: center;
`;

export const TypeBadgesContainer = styled.View`
  flex-direction: row;
  margin-top: 5px;
`;

export const TypeBadge = styled.View<{ type: string }>`
  background-color: ${(props: { type: string }) => getTypeColor(props.type)};
  border-radius: 10px;
  padding: 3px 8px;
  margin: 0 2px;
`;

export const TypeBadgeText = styled.Text`
  font-size: 10px;
  color: white;
  text-transform: capitalize;
`;

// Helper function to get color based on Pokémon type
function getTypeColor(type: string): string {
  const typeColors: Record<string, string> = {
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
    default: "#777777",
  };

  return typeColors[type] || typeColors.default;
}

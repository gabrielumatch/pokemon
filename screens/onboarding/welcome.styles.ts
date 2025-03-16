import styled from "styled-components/native";
import { Dimensions } from "react-native";

const { width, height } = Dimensions.get("window");

export const WelcomeContainer = styled.View`
  flex: 1;
  align-items: center;
  justify-content: center;
  background-color: #f5f5f5;
  padding: 24px;
`;

export const PokemonLogo = styled.Image`
  width: ${width * 0.7}px;
  height: ${width * 0.25}px;
  margin-bottom: 40px;
  resize-mode: contain;
`;

export const PokemonImage = styled.Image`
  width: ${width * 0.6}px;
  height: ${width * 0.6}px;
  margin-bottom: 30px;
  resize-mode: contain;
`;

export const WelcomeTitle = styled.Text`
  font-size: 28px;
  font-weight: bold;
  color: #1a1a1a;
  margin-bottom: 16px;
  text-align: center;
`;

export const WelcomeText = styled.Text`
  font-size: 16px;
  color: #4a4a4a;
  margin-bottom: 40px;
  text-align: center;
  line-height: 22px;
`;

export const NextButton = styled.TouchableOpacity`
  background-color: #ee6b2f;
  border-radius: 25px;
  padding: 15px 0;
  width: 80%;
  align-items: center;
  margin-top: 20px;
  elevation: 3;
  shadow-color: #000;
  shadow-offset: 0px 2px;
  shadow-opacity: 0.25;
  shadow-radius: 3.84px;
`;

export const NextButtonText = styled.Text`
  color: white;
  font-size: 18px;
  font-weight: bold;
`;

export const ProgressBar = styled.View`
  flex-direction: row;
  margin-top: 30px;
`;

export const ProgressDot = styled.View<{ active: boolean }>`
  width: 10px;
  height: 10px;
  border-radius: 5px;
  background-color: ${(props: { active: boolean }) =>
    props.active ? "#ee6b2f" : "#dedede"};
  margin: 0 5px;
`;

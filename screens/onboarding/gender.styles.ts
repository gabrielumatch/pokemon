import styled from "styled-components/native";
import { Dimensions } from "react-native";

const { width } = Dimensions.get("window");

export const GenderContainer = styled.View`
  flex: 1;
  align-items: center;
  justify-content: center;
  background-color: #f5f5f5;
  padding: 24px;
`;

export const GenderTitle = styled.Text`
  font-size: 24px;
  font-weight: bold;
  color: #1a1a1a;
  margin-bottom: 10px;
  text-align: center;
`;

export const GenderSubtitle = styled.Text`
  font-size: 16px;
  color: #4a4a4a;
  margin-bottom: 40px;
  text-align: center;
`;

export const GenderOptionsContainer = styled.View`
  flex-direction: row;
  justify-content: space-around;
  width: 100%;
  margin-bottom: 40px;
`;

export const GenderOption = styled.TouchableOpacity<{ selected: boolean }>`
  width: ${width * 0.4}px;
  align-items: center;
  background-color: ${(props: { selected: boolean }) =>
    props.selected ? "#f8e1d9" : "white"};
  padding: 15px;
  border-radius: 10px;
  border-width: 2px;
  border-color: ${(props: { selected: boolean }) =>
    props.selected ? "#ee6b2f" : "#dedede"};
`;

export const CharacterImage = styled.Image`
  width: ${width * 0.25}px;
  height: ${width * 0.4}px;
  margin-bottom: 10px;
  resize-mode: contain;
`;

export const GenderText = styled.Text`
  font-size: 16px;
  font-weight: bold;
  color: #1a1a1a;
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

export const ErrorText = styled.Text`
  color: #d53b47;
  font-size: 14px;
  margin-bottom: 15px;
  text-align: center;
`;

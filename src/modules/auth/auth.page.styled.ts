import styled from "styled-components/native";
import { colors } from "@/src/theme/colors";

export const AuthContainer = styled.View`
  flex: 1;
  justify-content: center;
  padding: 24px;
  background-color: ${colors.background};
`;

export const LogoContainer = styled.View`
  align-items: center;
  margin-bottom: 32px;
`;

export const Logo = styled.Image`
  width: 200px;
  height: 80px;
  resize-mode: contain;
`;

export const PokeBallImage = styled.Image`
  width: 40px;
  height: 40px;
  margin-right: 10px;
`;

export const AuthTitle = styled.Text`
  font-size: 28px;
  font-weight: bold;
  color: ${colors.primary};
  margin-bottom: 24px;
  text-align: center;
`;

export const AuthInput = styled.TextInput`
  background-color: ${colors.card};
  padding: 16px;
  border-radius: 12px;
  margin-bottom: 16px;
  font-size: 16px;
  border-width: 1px;
  border-color: #ddd;
  color: ${colors.text};
`;

export const AuthButton = styled.TouchableOpacity`
  background-color: ${colors.primary};
  padding: 16px;
  border-radius: 30px;
  margin-top: 8px;
  margin-bottom: 24px;
  elevation: 2;
  shadow-color: #000;
  shadow-offset: 0px 2px;
  shadow-opacity: 0.1;
  shadow-radius: 3px;
`;

export const AuthButtonText = styled.Text`
  color: ${colors.white};
  font-size: 18px;
  font-weight: bold;
  text-align: center;
`;

export const AuthLink = styled.TouchableOpacity`
  padding: 8px;
`;

export const AuthLinkText = styled.Text`
  color: ${colors.secondary};
  font-size: 16px;
  text-align: center;
`;

export const DecorationContainer = styled.View`
  position: absolute;
  top: 20px;
  left: 0;
  right: 0;
  align-items: center;
`;

export const ErrorText = styled.Text`
  color: ${colors.error};
  text-align: center;
  margin-bottom: 16px;
  font-size: 14px;
`;

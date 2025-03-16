import styled from "styled-components/native";
import { colors } from "@/src/theme/colors";

export const AuthContainer = styled.View`
  flex: 1;
  justify-content: center;
  padding: 24px;
  background-color: ${colors.background};
`;

export const AuthTitle = styled.Text`
  font-size: 32px;
  font-weight: bold;
  color: ${colors.text};
  margin-bottom: 32px;
  text-align: center;
`;

export const AuthInput = styled.TextInput`
  background-color: ${colors.card};
  padding: 16px;
  border-radius: 12px;
  margin-bottom: 16px;
  font-size: 16px;
  color: ${colors.text};
`;

export const AuthButton = styled.TouchableOpacity`
  background-color: ${colors.primary};
  padding: 16px;
  border-radius: 12px;
  margin-top: 8px;
  margin-bottom: 24px;
`;

export const AuthButtonText = styled.Text`
  color: ${colors.white};
  font-size: 16px;
  font-weight: bold;
  text-align: center;
`;

export const AuthLink = styled.TouchableOpacity`
  padding: 8px;
`;

export const AuthLinkText = styled.Text`
  color: ${colors.primary};
  font-size: 14px;
  text-align: center;
`; 
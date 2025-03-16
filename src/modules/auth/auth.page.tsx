import { useState } from "react";
import { Link, usePathname } from "expo-router";
import { useAuth } from "@/contexts/AuthContext";
import { View, Alert } from "react-native";
import {
  AuthContainer,
  AuthTitle,
  AuthInput,
  AuthButton,
  AuthButtonText,
  AuthLink,
  AuthLinkText,
  LogoContainer,
  Logo,
  ErrorText,
} from "./auth.page.styled";
import { GlobalPageStyled } from "@/src/global-style";

export default function AuthPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { signIn } = useAuth();
  const path = usePathname();
  const isLogin = path === "/login";

  const handleAuth = async () => {
    if (!email || !password) {
      setError("Please enter both email and password");
      return;
    }

    try {
      await signIn(email, password);
    } catch (err: any) {
      setError(err.message || "Authentication failed");
    }
  };

  return (
    <GlobalPageStyled>
      <AuthContainer>
        <LogoContainer>
          <Logo source={require("@/assets/images/logo.png")} />
        </LogoContainer>

        <AuthTitle>Trainer Login</AuthTitle>

        {error ? <ErrorText>{error}</ErrorText> : null}

        <AuthInput
          placeholder="Email"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={(text: string) => {
            setEmail(text);
            setError("");
          }}
        />

        <AuthInput
          placeholder="Password"
          secureTextEntry
          autoCapitalize="none"
          value={password}
          onChangeText={(text: string) => {
            setPassword(text);
            setError("");
          }}
        />

        <AuthButton onPress={handleAuth}>
          <AuthButtonText>Log In</AuthButtonText>
        </AuthButton>

        <Link href="/register" asChild>
          <AuthLink>
            <AuthLinkText>New Trainer? Register Now</AuthLinkText>
          </AuthLink>
        </Link>
      </AuthContainer>
    </GlobalPageStyled>
  );
}

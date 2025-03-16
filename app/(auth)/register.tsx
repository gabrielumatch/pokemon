import { useState } from "react";
import { Link } from "expo-router";
import { useAuth } from "@/contexts/AuthContext";
import { GlobalPageStyled } from "@/src/global-style";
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
} from "@/src/modules/auth/auth.page.styled";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { signUp, isLoading } = useAuth();

  const handleRegister = async () => {
    if (!email || !password) {
      setError("Please enter both email and password");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    try {
      await signUp(email, password);
    } catch (err: any) {
      setError(err.message || "Registration failed");
    }
  };

  return (
    <GlobalPageStyled>
      <AuthContainer>
        <LogoContainer>
          <Logo source={require("@/assets/images/logo.png")} />
        </LogoContainer>

        <AuthTitle>Become a Trainer</AuthTitle>

        {error ? <ErrorText>{error}</ErrorText> : null}

        <AuthInput
          placeholder="Email"
          value={email}
          onChangeText={(text: string) => {
            setEmail(text);
            setError("");
          }}
          autoCapitalize="none"
          keyboardType="email-address"
        />

        <AuthInput
          placeholder="Password"
          value={password}
          onChangeText={(text: string) => {
            setPassword(text);
            setError("");
          }}
          secureTextEntry
        />

        <AuthButton onPress={handleRegister} disabled={isLoading}>
          <AuthButtonText>
            {isLoading ? "Registering..." : "Register"}
          </AuthButtonText>
        </AuthButton>

        <Link href="/login" asChild>
          <AuthLink>
            <AuthLinkText>Already a Trainer? Log In</AuthLinkText>
          </AuthLink>
        </Link>
      </AuthContainer>
    </GlobalPageStyled>
  );
}

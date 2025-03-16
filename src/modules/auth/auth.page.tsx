import { View } from "react-native";
import { Link } from "expo-router";
import { AuthContainer, AuthTitle, AuthInput, AuthButton, AuthButtonText, AuthLink, AuthLinkText } from "./auth.page.styled";
import { GlobalPageStyled } from "@/src/global-style";

export default function AuthPage() {
    return (
        <GlobalPageStyled>
            <AuthContainer>
                <AuthTitle>Welcome Back!</AuthTitle>

                <AuthInput
                    placeholder="University Email"
                    keyboardType="email-address"
                    autoCapitalize="none"
                />

                <AuthInput
                    placeholder="Password"
                    secureTextEntry
                    autoCapitalize="none"
                />

                <AuthButton>
                    <AuthButtonText>Login</AuthButtonText>
                </AuthButton>

                <Link href="/register" asChild>
                    <AuthLink>
                        <AuthLinkText>Don't have an account? Register</AuthLinkText>
                    </AuthLink>
                </Link>
            </AuthContainer>
        </GlobalPageStyled>
    );
} 
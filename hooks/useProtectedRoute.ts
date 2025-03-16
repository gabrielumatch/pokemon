import { useEffect, useState } from "react";
import { router } from "expo-router";
import { useAuth } from "@/contexts/AuthContext";
import AsyncStorage from "@react-native-async-storage/async-storage";

export function useProtectedRoute() {
  const { user, isLoading: authLoading } = useAuth();
  const [onboardingCompleted, setOnboardingCompleted] = useState<
    boolean | null
  >(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function checkOnboarding() {
      try {
        const onboardingStatus = await AsyncStorage.getItem(
          "@pokemon_onboarding_completed"
        );
        setOnboardingCompleted(onboardingStatus === "true");
        setIsLoading(false);
      } catch (e) {
        setOnboardingCompleted(false);
        setIsLoading(false);
      }
    }

    if (!authLoading) {
      checkOnboarding();
    }
  }, [authLoading]);

  useEffect(() => {
    if (!isLoading) {
      if (!user) {
        // If not loading and there's no user, redirect to login
        router.replace("/login");
      } else if (user && onboardingCompleted === false) {
        // If user is logged in but hasn't completed onboarding, redirect to onboarding
        router.replace("/onboarding/welcome");
      }
    }
  }, [user, isLoading, onboardingCompleted]);

  return {
    isAuthenticated: !!user && onboardingCompleted === true,
    isLoading: isLoading || authLoading,
  };
}

import { useEffect, useState } from "react";
import { router } from "expo-router";
import { useAuth } from "@/contexts/AuthContext";
import AsyncStorage from "@react-native-async-storage/async-storage";

export function useProtectedRoute() {
  const { user, isLoading: authLoading } = useAuth();
  const [isLoading, setIsLoading] = useState(true);
  const [onboardingState, setOnboardingState] = useState({
    hasCompletedOnboarding: false,
  });

  useEffect(() => {
    async function checkOnboardingStatus() {
      if (!user) {
        setIsLoading(false);
        return;
      }

      try {
        // Check for onboarding completion flag
        const onboardingCompleted = await AsyncStorage.getItem(
          "@pokemon_onboarding_completed"
        );
        let hasCompletedOnboarding = onboardingCompleted === "true";

        // Players who picked a starter before the flag existed have finished
        // onboarding too; record that so the check is cheap next time
        if (!hasCompletedOnboarding) {
          const starter = await AsyncStorage.getItem("@pokemon_starter");
          if (starter) {
            hasCompletedOnboarding = true;
            await AsyncStorage.setItem("@pokemon_onboarding_completed", "true");
          }
        }

        setOnboardingState({ hasCompletedOnboarding });

        setIsLoading(false);
      } catch (error) {
        console.error("Error checking onboarding status:", error);
        setIsLoading(false);
      }
    }

    if (!authLoading) {
      checkOnboardingStatus();
    }
  }, [authLoading, user]);

  useEffect(() => {
    if (!isLoading && !authLoading) {
      if (!user) {
        // If not logged in, redirect to login
        router.replace("/login");
      } else if (user && !onboardingState.hasCompletedOnboarding) {
        // If logged in but hasn't completed onboarding, redirect to onboarding
        router.replace("/onboarding/welcome");
      }
    }
  }, [user, isLoading, authLoading, onboardingState]);

  return {
    isAuthenticated: !!user && onboardingState.hasCompletedOnboarding,
    isLoading: isLoading || authLoading,
  };
}

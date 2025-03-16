import { useEffect, useState } from "react";
import { router } from "expo-router";
import { useAuth } from "@/contexts/AuthContext";
import AsyncStorage from "@react-native-async-storage/async-storage";

export function useProtectedRoute() {
  const { user, isLoading: authLoading } = useAuth();
  const [isLoading, setIsLoading] = useState(true);
  const [onboardingState, setOnboardingState] = useState({
    hasName: false,
    hasGender: false,
    hasStarterPokemon: false,
  });

  useEffect(() => {
    async function checkOnboardingStatus() {
      if (!user) {
        setIsLoading(false);
        return;
      }

      try {
        // Check for required onboarding data
        const [nameData, genderData, pokemonData] = await Promise.all([
          AsyncStorage.getItem("@pokemon_trainer_name"),
          AsyncStorage.getItem("@pokemon_trainer_gender"),
          AsyncStorage.getItem("@pokemon_starter"),
        ]);

        setOnboardingState({
          hasName: !!nameData,
          hasGender: !!genderData,
          hasStarterPokemon: !!pokemonData,
        });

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
        // If not loading and there's no user, redirect to login
        router.replace("/login");
      } else if (user) {
        const { hasName, hasGender, hasStarterPokemon } = onboardingState;

        // Redirect based on missing information
        if (!hasName) {
          router.replace("/onboarding/name");
        } else if (!hasGender) {
          router.replace("/onboarding/gender");
        } else if (!hasStarterPokemon) {
          router.replace("/onboarding/starter-pokemon");
        }
        // If all checks pass, user stays on the current page
      }
    }
  }, [user, isLoading, authLoading, onboardingState]);

  // User is authenticated and has completed onboarding if they have all required data
  const isAuthenticated =
    !!user &&
    onboardingState.hasName &&
    onboardingState.hasGender &&
    onboardingState.hasStarterPokemon;

  return {
    isAuthenticated,
    isLoading: isLoading || authLoading,
  };
}

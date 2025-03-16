import StarterPokemonSelection from "@/screens/onboarding/starter-pokemon";
import { STARTER_EVOLUTION_LEVELS } from "@/src/utils/pokemon-helpers";
import { useEffect } from "react";

export default function StarterPokemonScreen() {
  useEffect(() => {
    // Debug log evolution data when this screen loads
    console.log("[DEBUG] Available starter Pokémon evolution paths:");
    Object.entries(STARTER_EVOLUTION_LEVELS).forEach(([id, details]) => {
      console.log(
        `Pokémon #${id}: evolves to #${details.evolvesTo} at level ${details.minLevel}`
      );
    });
  }, []);

  return <StarterPokemonSelection />;
}

import { Pokemon, StarterPokemon } from "../types/pokemon.types";

const API_BASE_URL = "https://pokeapi.co/api/v2";

/**
 * Fetch a Pokémon by ID or name
 */
export async function fetchPokemon(
  idOrName: number | string
): Promise<Pokemon> {
  try {
    const response = await fetch(`${API_BASE_URL}/pokemon/${idOrName}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch Pokémon: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error("Error fetching Pokémon:", error);
    throw error;
  }
}

/**
 * Get starter Pokémon (traditional starters from each generation)
 */
export async function fetchStarterPokemon(): Promise<StarterPokemon[]> {
  // IDs of the traditional starter Pokémon from Gen 1
  const starterIds = [1, 4, 7]; // Bulbasaur, Charmander, Squirtle

  try {
    const promises = starterIds.map((id) => fetchPokemon(id));
    const pokemonList = await Promise.all(promises);

    return pokemonList.map((pokemon) => ({
      id: pokemon.id,
      name: pokemon.name,
      sprite: pokemon.sprites.other["official-artwork"].front_default,
      types: pokemon.types.map((t) => t.type.name),
    }));
  } catch (error) {
    console.error("Error fetching starter Pokémon:", error);
    throw error;
  }
}

/**
 * Get a selection of Gen 1 Pokémon (first 9)
 */
export async function fetchGen1Pokemon(): Promise<StarterPokemon[]> {
  // Fetch first 9 Gen 1 Pokémon
  const pokemonIds = [1, 4, 7, 25, 133, 143, 129, 54, 16]; // Various Gen 1 Pokémon including starters

  try {
    const promises = pokemonIds.map((id) => fetchPokemon(id));
    const pokemonList = await Promise.all(promises);

    return pokemonList.map((pokemon) => ({
      id: pokemon.id,
      name: pokemon.name,
      sprite: pokemon.sprites.other["official-artwork"].front_default,
      types: pokemon.types.map((t) => t.type.name),
    }));
  } catch (error) {
    console.error("Error fetching Gen 1 Pokémon:", error);
    throw error;
  }
}

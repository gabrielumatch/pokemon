export interface PokemonType {
  name: string;
  url: string;
}

export interface PokemonTypeInfo {
  slot: number;
  type: PokemonType;
}

export interface PokemonSprites {
  front_default: string;
  back_default: string;
  front_shiny: string;
  back_shiny: string;
  other: {
    "official-artwork": {
      front_default: string;
    };
  };
}

export interface Pokemon {
  id: number;
  name: string;
  sprites: PokemonSprites;
  types: PokemonTypeInfo[];
  height: number;
  weight: number;
  stats: {
    base_stat: number;
    effort: number;
    stat: {
      name: string;
      url: string;
    };
  }[];
}

export interface StarterPokemon {
  id: number;
  name: string;
  sprite: string;
  types: string[];
}

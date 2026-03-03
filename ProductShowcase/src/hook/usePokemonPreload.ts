import { useEffect, useState } from "react";
import { getPokemons } from "../api/pokemonService";
import type { Pokemon } from "../types/pokemon";

export function usePokemonPreload() {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPokemons()
      .then(setPokemons)
      .finally(() => setLoading(false));
  }, []);

  return { pokemons, loading };
}
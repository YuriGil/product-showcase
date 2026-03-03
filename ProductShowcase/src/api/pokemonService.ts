import { api } from "./axios";
import type { Pokemon } from "../types/pokemon";

type ApiType = {
  type: { name: string };
};

type ApiAbility = {
  ability: { name: string };
};

type ApiStat = {
  base_stat: number;
  stat: { name: string };
};

type ApiPokemon = {
  id: number;
  name: string;
  height: number;
  weight: number;
  base_experience: number;
  sprites: {
    front_default: string | null;
    other?: {
      "official-artwork"?: {
        front_default?: string;
      };
      showdown?: {
        front_default?: string;
      };
    };
  };
  types: ApiType[];
  abilities: ApiAbility[];
  stats: ApiStat[];
};

function mapPokemon(data: ApiPokemon): Pokemon {
  return {
    id: data.id,
    name: data.name,
    image: data.sprites.other?.showdown?.front_default ?? 
           data.sprites.other?.["official-artwork"]?.front_default ??
           data.sprites.front_default ??
           "",
    types: data.types.map((t) => t.type.name),
    height: data.height,
    weight: data.weight,
    base_experience: data.base_experience,
    abilities: data.abilities.map((a) => a.ability.name),
    stats: data.stats.map((s) => ({
      name: s.stat.name,
      value: s.base_stat,
    })),
  };
}

export async function getPokemons(
  limit = 20,
  offset = 0
): Promise<Pokemon[]> {
  try {
    const safeLimit = Math.min(limit, 151 - offset);
    
    if (safeLimit <= 0) {
      return [];
    }
    
    const { data } = await api.get("/pokemon", {
      params: { limit: safeLimit, offset },
    });

    const results = await Promise.all(
      data.results.map(async (p: { name: string }) => {
        const { data: detail } = await api.get(`/pokemon/${p.name}`);
        return mapPokemon(detail);
      })
    );

    return results;
  } catch (error) {
    console.error("Error fetching pokemons:", error);
    return [];
  }
}

export async function getPokemonByName(
  name: string
): Promise<Pokemon | null> {
  try {
    const { data } = await api.get(`/pokemon/${name}`);
    return mapPokemon(data);
  } catch (error) {
    console.error("Error fetching pokemon:", error);
    return null;
  }
}

export async function getPokemonById(
  id: number
): Promise<Pokemon | null> {
  try {
    const { data } = await api.get(`/pokemon/${id}`);
    return mapPokemon(data);
  } catch (error) {
    console.error("Error fetching pokemon:", error);
    return null;
  }
}
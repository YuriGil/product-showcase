import { useState, useEffect, useCallback } from "react";
import PokemonCard from "../components/PokemonCard";
import Loading from "../components/Loading";
import Header from "../components/Header";
import { getPokemons } from "../api/pokemonService";
import type { Pokemon } from "../types/pokemon";

const MAX_RECORDS = 151;
const LIMIT = 20;

export function Home() {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  const [filteredPokemons, setFilteredPokemons] = useState<Pokemon[]>([]);
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [offset, setOffset] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    loadInitialPokemons();
  }, []);

  const loadInitialPokemons = async () => {
    try {
      setInitialLoading(true);
      const newPokemons = await getPokemons(LIMIT, 0);
      setPokemons(newPokemons);
      setOffset(LIMIT);
      setHasMore(newPokemons.length === LIMIT && LIMIT < MAX_RECORDS);
    } catch (error) {
      console.error("Error loading pokemons:", error);
    } finally {
      setInitialLoading(false);
    }
  };

  const loadMorePokemons = async () => {
    if (loading || !hasMore) return;
    
    try {
      setLoading(true);
      
      const remaining = MAX_RECORDS - offset;
      const nextLimit = remaining < LIMIT ? remaining : LIMIT;
      
      if (nextLimit <= 0) {
        setHasMore(false);
        return;
      }
      
      const newPokemons = await getPokemons(nextLimit, offset);
      setPokemons(prev => [...prev, ...newPokemons]);
      
      const newOffset = offset + nextLimit;
      setOffset(newOffset);
      
      setHasMore(newOffset < MAX_RECORDS);
    } catch (error) {
      console.error("Error loading more pokemons:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = useCallback((term: string) => {
    setSearchTerm(term);
    if (!term) {
      setFilteredPokemons([]);
      return;
    }
    
    const filtered = pokemons.filter(p => 
      p.name.toLowerCase().includes(term) || 
      p.id.toString().includes(term)
    );
    setFilteredPokemons(filtered);
  }, [pokemons]);

  const displayPokemons = searchTerm ? filteredPokemons : pokemons;

  if (initialLoading) {
    return (
      <section className="content">
        <Header onSearch={handleSearch} />
        <Loading />
      </section>
    );
  }

  return (
    <section className="content">
      <Header onSearch={handleSearch} />

      <ol className="pokemons">
        {displayPokemons.map((pokemon) => (
          <PokemonCard key={pokemon.id} pokemon={pokemon} />
        ))}
      </ol>

      {loading && <Loading />}

      {!searchTerm && hasMore && !loading && (
        <div className="pagination">
          <button onClick={loadMorePokemons}>
            Load More ({offset}/{MAX_RECORDS})
          </button>
        </div>
      )}
      
      {!searchTerm && !hasMore && pokemons.length > 0 && (
        <div className="pagination">
          <p className="text-gray-500">All {MAX_RECORDS} Pokémon loaded!</p>
        </div>
      )}
    </section>
  );
}
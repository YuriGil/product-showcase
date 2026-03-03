import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState, useCallback } from "react";
import { getPokemonByName } from "../api/pokemonService";
import type { Pokemon } from "../types/pokemon";
import Loading from "../components/Loading";

export function PokemonDetails() {
  const { name } = useParams();
  const navigate = useNavigate();
  const [pokemon, setPokemon] = useState<Pokemon | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadPokemon = useCallback(async () => {
    if (!name) return;
    
    try {
      setLoading(true);
      setError(null);
      const data = await getPokemonByName(name);
      
      if (data) {
        setPokemon(data);
      } else {
        setError("Pokémon não encontrado");
      }
    } catch (error) {
      setError("Erro ao carregar Pokémon");
      console.error("Error loading pokemon:", error);
    } finally {
      setLoading(false);
    }
  }, [name]);

  useEffect(() => {
    loadPokemon();
  }, [loadPokemon]);

  if (loading) return <Loading />;
  
  if (error || !pokemon) {
    return (
      <div className="poke-container">
        <div className="pokedex-details p-8 text-center">
          <h2 className="text-white text-2xl mb-4">Erro</h2>
          <p className="text-gray-400 mb-4">{error || "Pokémon não encontrado"}</p>
          <button 
            onClick={() => navigate(-1)}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
          >
            Voltar
          </button>
        </div>
      </div>
    );
  }

  const mainType = pokemon.types[0];
  const baseExperience = pokemon.stats.reduce((acc, s) => acc + s.value, 0) / 6;

  return (
    <div className="poke-container">
      <div className="pokedex-details">
        <img className="poke-background" src="/pokeball-gray.svg" alt="" />

        <div className={`header-details ${mainType}`}>
          <button className="back" onClick={() => navigate(-1)}>
            <div className="seta"></div>&nbsp; &nbsp; PokeDex
          </button>
          <img src={pokemon.image} alt={pokemon.name} />
          <img className="background" src="/pokeball-gray.svg" alt="" />
          <span className="poke-number"># {pokemon.id}</span>
        </div>

        <h1 className="name-details">{pokemon.name}</h1>

        <div className="pokemon-info">
          <ol className="types-details">
            {pokemon.types.map((type) => (
              <li key={type} className={`type-details ${type}`}>
                {type}
              </li>
            ))}
          </ol>
        </div>

        <div className="poke-medidas">
          <span className="height">Height: {pokemon.height}</span>
          <span className="weight">Weight: {pokemon.weight}</span>
        </div>

        <div className="poke-details">
          <p>Base Experience: {Math.round(baseExperience)}</p>
          <ul>
            <h3>Abilities</h3>
            {pokemon.abilities.map((ability) => (
              <li key={ability} className="type">
                {ability.replace('-', ' ')}
              </li>
            ))}
          </ul>
        </div>

        <h2>Base Stats</h2>
        <div className="baseStatsContainer">
          <div className="statsName">
            {pokemon.stats.map((stat) => (
              <div key={stat.name} className={`pokeStatusDetail`}>
                {stat.name} :
              </div>
            ))}
          </div>
          <div className="statsNumber">
            {pokemon.stats.map((stat) => {
              const percentage = (stat.value / 200) * 100;
              return (
                <div key={stat.name} className="statsBar">
                  <div className="progress-bar" style={{ width: `${percentage}%` }}>
                    <span>{stat.value}/200</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
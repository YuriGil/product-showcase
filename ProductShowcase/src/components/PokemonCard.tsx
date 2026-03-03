import { useNavigate } from "react-router-dom";
import type { Pokemon } from "../types/pokemon";

interface Props {
  pokemon: Pokemon;
}

export default function PokemonCard({ pokemon }: Props) {
  const navigate = useNavigate();
  const mainType = pokemon.types[0];

  const handleCardClick = () => {
    navigate(`/pokemon/${pokemon.name}`);
  };

  return (
    <li 
      className={`pokemon-card ${mainType}`}
      onClick={handleCardClick}
    >
      <span className="pokemon-number">#{pokemon.id}</span>
      <span className="pokemon-name">{pokemon.name}</span>

      <div className="pokemon-detail">
        <ol className="pokemon-types">
          {pokemon.types.map((type) => (
            <li key={type} className={`pokemon-type ${type}`}>
              {type}
            </li>
          ))}
        </ol>
        <img
          className="pokemon-image"
          src={pokemon.image}
          alt={pokemon.name}
          loading="lazy"
        />
      </div>

      <img
        className="pokeball-bg-card"
        src="/pokeball-gray.svg"
        alt=""
      />
    </li>
  );
}
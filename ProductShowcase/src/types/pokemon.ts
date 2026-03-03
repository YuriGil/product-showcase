export type Pokemon = {
  id: number;
  name: string;
  image: string;
  types: string[];
  height: number;
  weight: number;
  base_experience: number;
  abilities: string[];
  stats: {
    name: string;
    value: number;
  }[];
};

export default Pokemon;
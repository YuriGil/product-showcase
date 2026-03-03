import { useContext } from "react";
import {
  PokedexContext,
  type PokedexContextData,
} from "../context/PokedexContext";

export function usePokedex(): PokedexContextData {
  const context = useContext(PokedexContext);

  if (!context) {
    throw new Error(
      "usePokedex must be used within a PokedexProvider"
    );
  }

  return context;
}
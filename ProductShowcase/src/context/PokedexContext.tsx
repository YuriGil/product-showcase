import {
  createContext,
  useState,
  type ReactNode,
} from "react";

export interface PokedexContextData {
  dark: boolean;
  setDark: (value: boolean) => void;
}

export const PokedexContext =
  createContext<PokedexContextData | undefined>(undefined);

export function PokedexProvider({ children }: { children: ReactNode }) {
  const [dark, setDark] = useState(false);

  return (
    <PokedexContext.Provider
      value={{ dark, setDark }}
    >
      {children}
    </PokedexContext.Provider>
  );
}
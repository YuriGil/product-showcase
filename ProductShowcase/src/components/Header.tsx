import { useState } from "react";

interface HeaderProps {
  onSearch: (value: string) => void;
}

export default function Header({ onSearch }: HeaderProps) {
  const [value, setValue] = useState("");


  const handleSearch = () => {
    onSearch(value.toLowerCase());
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <div className="flex flex-col md:flex-row justify-between p-6 items-center gap-4">
      <img src="../assets/pokedex-logo.svg" className="h1-logo" alt="Pokédex" />

      <div className="flex gap-4 items-center">
        <div className="search">
          <span
            className="search-icon material-symbols-outlined"
            onClick={handleSearch}
          >
            search
          </span>
          <input
            className="search-input"
            type="search"
            placeholder="Search Pokemon!"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyPress={handleKeyPress}
          />
        </div>

        
      </div>
    </div>
  );
}
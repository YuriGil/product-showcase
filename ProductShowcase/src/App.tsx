import { AppRouter } from "./router/AppRouter";
import { PokedexProvider } from "./context/PokedexContext";
import "./styles/index.css";
import "./styles/pokedex.css";

function App() {
  return (
    <PokedexProvider>
      <AppRouter />
    </PokedexProvider>
  );
}

export default App;
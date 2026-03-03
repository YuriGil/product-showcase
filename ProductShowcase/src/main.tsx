import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { PokedexProvider } from "./context/PokedexContext";

const queryClient = new QueryClient();

ReactDOM.createRoot(document.getElementById("root")!)
.render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <PokedexProvider>
        <App />
      </PokedexProvider>
    </QueryClientProvider>
  </React.StrictMode>
);
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { TodoContext } from "./contexts/TodoContext.ts";
import { RootViewModel } from "./viewModels/RootViewModel.ts";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <TodoContext.Provider value={new RootViewModel()}>
      <App />
    </TodoContext.Provider>
  </StrictMode>
);

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App.tsx";
import { PersonalizationProvider } from "./context/PersonalizationContext.tsx";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <PersonalizationProvider>
      <App />
    </PersonalizationProvider>
  </StrictMode>,
);

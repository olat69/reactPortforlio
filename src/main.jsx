import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import "./styles/tokens.css";
import "./styles/typography.css";
import "./styles/hero.css";
import "./styles/intro.css";
import App from "./App";

const root = document.getElementById("root");
const app = (
  <StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </HelmetProvider>
  </StrictMode>
);

if (root.childElementCount) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}

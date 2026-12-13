import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { Router } from "~/libs/router/router";

import { App } from "./App/App";

import "./logic/i18n";
import "./index.css";

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Root element #root not found");
}

createRoot(rootElement).render(
  <StrictMode>
    <Router>
      <App />
    </Router>
  </StrictMode>,
);

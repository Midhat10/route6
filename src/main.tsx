import { createRoot } from "react-dom/client";
import "./index.css";
import { StrictMode } from "react";
import App from "./App";
import { BrowserRouter } from "react-router-dom";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter
      future={{ v7_relativeSplatPath: false, v7_startTransition: false }}
    >
      <App />
    </BrowserRouter>
  </StrictMode>,
);

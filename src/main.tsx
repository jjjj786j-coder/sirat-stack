import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

// Runtime diagnostics to detect duplicate React instances or version mismatches
try {
  console.log("React.version:", React.version);
  console.log("ReactDOM.createRoot:", typeof ReactDOM.createRoot === "function");
} catch {
  // ignore diagnostics in non-browser env
}

import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import "@fontsource/poppins/700.css";

import "./styles/globals.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
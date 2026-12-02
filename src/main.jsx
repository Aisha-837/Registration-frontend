import React from "react";
import ReactDOM from "react-dom/client";
// Fonts are bundled with the app (no Google Fonts link needed)
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/figtree";
import App from "./App.jsx";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { Toaster } from "sonner";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
    <Toaster
      theme="light"
      position="top-right"
      toastOptions={{
        style: {
          background: "#FFFFFF",
          border: "1px solid var(--canvas-border)",
          color: "var(--ink)",
          fontFamily: "'Geist', sans-serif",
          fontSize: "0.875rem",
        },
      }}
    />
  </StrictMode>,
);

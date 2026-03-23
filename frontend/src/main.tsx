import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "aos/dist/aos.css";
import AOS from "aos";
import App from "./App.tsx";

AOS.init({
  duration: 700,
  easing: "ease-out-cubic",
  once: false,
  offset: 80,
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "./styles/main.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <div className="min-h-screen bg-base-100 flex flex-col justify-center items-center px-4">
      <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold text-center text-primary mb-6">
        Welcome to Gamehub
      </h1>
      <p className="text-center text-base-content max-w-xl">
        Explore your favorite games, track your library, and dive into a curated
        gaming world. Sign in to start your adventure!
      </p>
      <div className="mt-8 flex gap-4">
        <button className="btn btn-primary btn-lg">Get Started</button>
        <button className="btn btn-secondary btn-lg">Learn More</button>
      </div>
    </div>
  </StrictMode>
);

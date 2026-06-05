/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Profile from "./components/Profile";
import Logros from "./components/Logros";
import Noticias from "./components/Noticias";
import VozCiudadana from "./components/VozCiudadana";
import Footer from "./components/Footer";

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    // Check initial preference from localStorage
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("garcia_ochoa_theme");
      if (saved) return saved === "dark";
      // Fallback to dark mode enabled by default as requested
      return true;
    }
    return true;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDarkMode) {
      root.classList.add("dark");
      localStorage.setItem("garcia_ochoa_theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("garcia_ochoa_theme", "light");
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setIsDarkMode((prev) => !prev);
  };

  return (
    <div className={`font-sans antialiased min-h-screen transition-colors duration-300 selection:bg-brand-blue/20 ${
      isDarkMode 
        ? "dark bg-slate-950 text-slate-100 selection:text-brand-gold-light" 
        : "bg-slate-50 text-slate-900 selection:text-brand-blue-dark"
    }`}>
      {/* Dynamic Header & Navigation */}
      <Navbar isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode} />

      <main className="flex-grow">
        {/* Section 1: Hero & Impact */}
        <Hero />

        {/* Section 2: Profile & History ("Quién Soy") */}
        <Profile />

        {/* Section 3: Initiatives & Real Accountability Grid */}
        <Logros />

        {/* Section 3.5: Gaceta de Noticias / Recent legislative work */}
        <Noticias />

        {/* Section 4: Citizen Dialog, Surveys and Interactive Proposal Loop */}
        <VozCiudadana />
      </main>

      {/* Footer & Privacy Safeguards */}
      <Footer />
    </div>
  );
}



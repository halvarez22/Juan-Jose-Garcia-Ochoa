/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { Menu, X, Landmark, Sun, Moon } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface NavbarProps {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

export default function Navbar({ isDarkMode, toggleDarkMode }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollTo = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const navLinks = [
    { name: "Trayectoria", id: "trayectoria" },
    { name: "Resultados", id: "resultados" },
    { name: "Noticias", id: "noticias" },
    { name: "Voz Ciudadana", id: "voz-ciudadana" },
    { name: "Contacto", id: "contacto" },
  ];

  return (
    <nav
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 dark:bg-slate-950/95 text-slate-900 dark:text-white border-b border-transparent dark:border-slate-900 shadow-md backdrop-blur-md py-3"
          : "bg-slate-900/40 text-white backdrop-blur-xs py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-12">
          {/* Logo / Brand Name */}
          <div 
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center space-x-2.5 cursor-pointer group"
          >
            <div className={`p-1 rounded-lg transition-colors flex items-center justify-center bg-white h-8 w-8 shadow-sm`}>
              <img src="/images/PRD_logo_(Mexico).svg.png" alt="PRD Logo" className="h-full object-contain" />
            </div>
            <div>
              <span className="font-display font-bold tracking-tight text-lg sm:text-xl block">
                Juan José García Ochoa
              </span>
              <span className={`text-[10px] tracking-wider uppercase font-mono block -mt-1 font-medium ${
                isScrolled ? "text-brand-blue-light dark:text-party-prd" : "text-brand-gold-light"
              }`}>
                Concertación & Legislación
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleScrollTo(link.id)}
                className={`font-sans font-medium text-sm transition-colors relative py-1.5 hover:text-brand-gold cursor-pointer ${
                  isScrolled ? "text-slate-700 dark:text-slate-200" : "text-white/90"
                }`}
              >
                {link.name}
              </button>
            ))}

            {/* Dark Mode Theme Toggle widget */}
            <button
              onClick={toggleDarkMode}
              className={`p-2 rounded-xl transition-colors cursor-pointer ${
                isScrolled 
                  ? "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900" 
                  : "text-white/90 hover:bg-white/10"
              }`}
              title={isDarkMode ? "Cambiar a Modo Claro" : "Cambiar a Modo Oscuro"}
              aria-label="Toggle theme mode"
            >
              {isDarkMode ? (
                <Sun className="h-4.5 w-4.5 text-party-prd" />
              ) : (
                <Moon className="h-4.5 w-4.5 text-slate-700" />
              )}
            </button>

            <button
              onClick={() => handleScrollTo("voz-ciudadana")}
              className="bg-brand-blue hover:bg-brand-blue-light dark:bg-party-morena dark:hover:bg-party-morena-dark text-white font-sans font-semibold text-xs px-4 py-2.5 rounded-lg transition-all shadow-sm hover:shadow-md cursor-pointer"
            >
              Participa Aquí
            </button>
          </div>

          {/* Mobile elements (menu & theme toggle) */}
          <div className="md:hidden flex items-center space-x-3">
            {/* Theme Toggle for Mobile */}
            <button
              onClick={toggleDarkMode}
              className={`p-2 rounded-xl transition-colors cursor-pointer ${
                isScrolled 
                  ? "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900" 
                  : "text-white/95 hover:bg-white/10"
              }`}
              aria-label="Toggle theme mode mobile"
            >
              {isDarkMode ? (
                <Sun className="h-4.5 w-4.5 text-party-prd" />
              ) : (
                <Moon className="h-4.5 w-4.5" />
              )}
            </button>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`p-2 rounded-md focus:outline-hidden cursor-pointer ${
                isScrolled ? "text-slate-800 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-900" : "text-white hover:bg-white/10"
              }`}
              aria-label="Toggles menu"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu with AnimatePresence */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="md:hidden bg-white dark:bg-slate-950 border-b border-slate-100 dark:border-slate-800 shadow-xl overflow-hidden"
          >
            <div className="px-2 pt-2 pb-4 space-y-1.5 sm:px-3 text-slate-800 dark:text-white">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleScrollTo(link.id)}
                  className="block w-full text-left px-4 py-3 text-base font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-900 hover:text-brand-blue dark:hover:text-brand-gold rounded-lg transition-colors cursor-pointer"
                >
                  {link.name}
                </button>
              ))}
              <div className="pt-2 px-4">
                <button
                  onClick={() => handleScrollTo("voz-ciudadana")}
                  className="w-full text-center bg-brand-blue dark:bg-party-morena hover:bg-brand-blue-light dark:hover:bg-party-morena-dark text-white font-sans font-bold py-3 px-4 rounded-lg transition-all shadow-sm cursor-pointer"
                >
                  Evaluar y Enviar Propuestas
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

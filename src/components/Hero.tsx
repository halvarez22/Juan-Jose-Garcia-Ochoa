/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { ArrowRight, Landmark, Vote, Award, BookOpen } from "lucide-react";

export default function Hero() {
  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section 
      id="hero"
      className="relative min-h-screen pt-28 pb-20 flex items-center bg-radial from-slate-50 via-slate-100 to-slate-200 dark:from-slate-800 dark:via-slate-900 dark:to-slate-950 text-slate-900 dark:text-white overflow-hidden transition-colors duration-300"
    >
      {/* Visual background decorations - premium design feel */}
      <div className="absolute inset-0 z-0 opacity-15 overflow-hidden">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" className="text-slate-950/15 dark:text-white/15" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="absolute top-1/4 right-0 w-[450px] h-[450px] bg-brand-blue/15 dark:bg-brand-blue/25 rounded-full blur-[140px] z-0 pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[300px] h-[300px] bg-brand-gold/10 dark:bg-brand-gold/15 rounded-full blur-[100px] z-0 pointer-events-none" />

      {/* Hero Content Container */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Text content (8 cols on desktop) */}
          <div className="lg:col-span-7 col-span-1 text-left space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center space-x-2 bg-brand-blue/10 dark:bg-brand-blue/35 border border-brand-blue-light/20 dark:border-brand-blue-light/30 px-3.5 py-1.5 rounded-full text-brand-blue dark:text-brand-gold-light font-mono text-xs tracking-wider uppercase font-semibold"
            >
              <Vote className="h-3.5 w-3.5 animate-pulse text-brand-blue dark:text-brand-gold" />
              <span>Servicio Público y Democracia</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-display font-extrabold text-3.5xl sm:text-5xl lg:text-[4.25rem] leading-none tracking-tight text-slate-900 dark:text-white"
            >
              Juan José García Ochoa
              <span className="block mt-1 sm:mt-2 text-2xl sm:text-3.5xl lg:text-4xl text-slate-600 dark:text-slate-300 font-sans font-light">
                Trayectoria, Compromiso y Resultados por México
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="font-sans text-brand-blue-dark dark:text-brand-gold text-lg sm:text-xl font-medium tracking-wide max-w-2xl"
            >
              "Construyendo puentes, consolidando derechos y transformando el diálogo en leyes."
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="font-sans text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed max-w-xl font-light"
            >
              Servidor público, ex Diputado Federal y especialista en concertación política y derechos humanos. Una vida dedicada al fortalecimiento democrático y el bienestar común.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 pt-4"
            >
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleScrollTo("voz-ciudadana")}
                className="bg-brand-blue hover:bg-brand-blue-light text-white font-semibold font-sans px-7 py-4 rounded-xl inline-flex items-center justify-center space-x-2 transition-all shadow-lg hover:shadow-brand-blue/30 cursor-pointer text-sm"
              >
                <span>Participa en la Encuesta</span>
                <ArrowRight className="h-4 w-4" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleScrollTo("resultados")}
                className="bg-slate-200 dark:bg-white/10 hover:bg-slate-300 dark:hover:bg-white/15 text-slate-800 dark:text-white font-semibold font-sans px-7 py-4 rounded-xl inline-flex items-center justify-center space-x-2 transition-all border border-slate-300 dark:border-white/20 hover:border-slate-400 dark:hover:border-white/40 cursor-pointer text-sm"
              >
                <span>Ver Logros Legislativos</span>
              </motion.button>
            </motion.div>
          </div>

          {/* Graphical badge / sidebar visual for senior UX polish (5 cols on desktop) */}
          <div className="lg:col-span-5 col-span-1 flex justify-center lg:justify-end items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/65 rounded-3xl p-6 sm:p-8 shadow-xl dark:shadow-2xl relative max-w-md w-full overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-blue/15 rounded-full blur-2xl" />
              
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-brand-blue/10 dark:bg-brand-blue/30 text-brand-blue dark:text-brand-gold rounded-2xl">
                    <Landmark className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">Pilar de Gestión</p>
                    <p className="font-display text-lg font-bold text-slate-900 dark:text-white">Consenso e Institución</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start space-x-3.5 border-l-2 border-brand-blue pl-4 py-1">
                    <p className="text-xs text-slate-600 dark:text-slate-300 font-light leading-relaxed">
                      <strong className="text-slate-900 dark:text-white block font-medium mb-0.5">Especialista en Diálogo Social:</strong>
                      Coordinación directa de consensos para lograr estabilidad y reformas progresistas.
                    </p>
                  </div>

                  <div className="flex items-start space-x-3.5 border-l-2 border-brand-gold pl-4 py-1">
                    <p className="text-xs text-slate-600 dark:text-slate-300 font-light leading-relaxed">
                      <strong className="text-slate-900 dark:text-white block font-medium mb-0.5">Corte Penal Internacional:</strong>
                      Impulso clave a nivel nacional para la ratificación del Estatuto de Roma y la tutela de derechos humanos.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 pt-2 text-center">
                  <div className="bg-slate-50 dark:bg-slate-900/50 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700/40">
                    <p className="text-brand-blue dark:text-brand-gold font-display text-xl font-bold">LIX</p>
                    <p className="text-[9px] text-slate-500 dark:text-slate-400 uppercase font-sans">Legislatura</p>
                  </div>
                  <div className="bg-slate-50 dark:bg-slate-900/50 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700/40">
                    <p className="text-brand-blue dark:text-brand-gold font-display text-xl font-bold">SIL</p>
                    <p className="text-[9px] text-slate-500 dark:text-slate-400 uppercase font-sans">Verificable</p>
                  </div>
                  <div className="bg-slate-50 dark:bg-slate-900/50 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700/40">
                    <p className="text-brand-blue dark:text-brand-gold font-display text-xl font-bold">CDMX</p>
                    <p className="text-[9px] text-slate-500 dark:text-slate-400 uppercase font-sans">Gobernanza</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}

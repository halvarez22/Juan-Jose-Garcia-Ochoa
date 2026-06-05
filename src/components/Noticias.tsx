/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Calendar, ArrowRight, Newspaper, Bookmark, Clock, Flame, ChevronRight } from "lucide-react";

interface NewsItem {
  id: string;
  category: "Gobernanza" | "Derechos Humanos" | "Legislatura" | "Participación";
  title: string;
  date: string;
  readTime: string;
  summary: string;
  highlights: string[];
  officialSource: string;
  sourceUrl: string;
  isHot?: boolean;
  imageUrl?: string;
}

const NEWS_DATA: NewsItem[] = [
  {
    id: "news-1",
    category: "Gobernanza",
    title: "Mesa de Concertación y Diálogo para la Estabilidad Metropolitana",
    date: "14 de Mayo, 2026",
    readTime: "3 min de lectura",
    summary: "Se coordinaron con éxito esfuerzos con líderes comunitarios y alcaldías de la CDMX para garantizar que la gobernabilidad y el respeto a la libre manifestación de ideas sigan siendo el eje rector de la paz social.",
    highlights: [
      "Diálogo directo con movimientos sociales",
      "Mesas de trabajo semanales",
      "Garantía de certidumbre institucional"
    ],
    officialSource: "Gobierno CDMX / Concertación",
    sourceUrl: "https://cdmx.gob.mx",
    isHot: true,
    imageUrl: "/images/diputado_2.jpg"
  },
  {
    id: "news-2",
    category: "Derechos Humanos",
    title: "Impulso de Coordinación Legislativa con Enfoque en el Estatuto de Roma",
    date: "28 de Abril, 2026",
    readTime: "5 min de lectura",
    summary: "En seguimiento a su trayectoria legislativa crucial, se consolida el diálogo federal en foros académicos para robustecer el alcance de la Corte Penal Internacional y blindar las leyes mexicanas.",
    highlights: [
      "Protección de garantías individuales",
      "Colaboración con la CDHCM",
      "Foros de análisis penal internacional"
    ],
    officialSource: "Comisión de DH / SIL",
    sourceUrl: "https://cdhcm.org.mx",
    imageUrl: "/images/diputado_3.jpg"
  },
  {
    id: "news-3",
    category: "Participación",
    title: "Puesta en Marcha del Portal Abierto 'Voz Ciudadana y Evaluación'",
    date: "05 de Junio, 2026",
    readTime: "2 min de lectura",
    summary: "Se lanza la plataforma digital interactiva de captación ciudadana. Un hito en transparencia que permite calificar de manera transparente el desempeño y proponer reformas de ley.",
    highlights: [
      "Encuesta de satisfacción directa",
      "Seguimiento estadístico confidencial",
      "Rendición de cuentas en tiempo real"
    ],
    officialSource: "Portal de Consenso Ciudadano",
    sourceUrl: "#voz-ciudadana"
  },
  {
    id: "news-4",
    category: "Legislatura",
    title: "Mesas de Diálogo Plural por la Transparencia y Anticorrupción",
    date: "10 de Marzo, 2026",
    readTime: "4 min de lectura",
    summary: "Coordinación directa de consensos interpartidistas enfocados en optimizar la rendición de cuentas. Un esfuerzo sistemático para que el ciudadano evalúe directamente la asignación presupuestal.",
    highlights: [
      "Vigilancia de recursos públicos",
      "Mecanismos de gobierno abierto",
      "Acceso irrestricto a la información"
    ],
    officialSource: "Cámara de Diputados",
    sourceUrl: "https://diputados.gob.mx"
  }
];

export default function Noticias() {
  const [selectedCategory, setSelectedCategory] = useState<string>("Todas");
  const [activeCard, setActiveCard] = useState<string | null>(null);

  const categories = ["Todas", "Gobernanza", "Derechos Humanos", "Legislatura", "Participación"];

  const filteredNews = selectedCategory === "Todas"
    ? NEWS_DATA
    : NEWS_DATA.filter(item => item.category === selectedCategory);

  return (
    <section 
      id="noticias"
      className="py-24 bg-slate-100 dark:bg-slate-950 text-slate-950 dark:text-white relative overflow-hidden border-t border-slate-200 dark:border-slate-900 transition-colors duration-300"
    >
      {/* Background visual styles */}
      <div className="absolute top-0 right-1/4 w-80 h-80 bg-party-morena/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-party-prd/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header content section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div className="space-y-4 max-w-2xl text-left">
            <div className="inline-flex items-center space-x-2 bg-party-morena/10 dark:bg-party-morena/30 text-brand-blue dark:text-party-prd border border-brand-blue/20 dark:border-party-morena/40 px-3.5 py-1 rounded-sm font-mono text-xs uppercase tracking-wider font-semibold">
              <Newspaper className="h-4 w-4 text-brand-blue dark:text-party-prd animate-pulse" />
              <span>Gaceta Informativa y Actualidad</span>
            </div>
            
            <h2 className="font-display font-black text-3.5xl sm:text-4.5xl leading-tight text-slate-900 dark:text-white">
              Noticias Recientes del Trabajo Legislativo
            </h2>
            <p className="font-sans text-sm sm:text-base text-slate-600 dark:text-slate-300 font-light leading-relaxed">
              Manténgase al tanto de las actividades más recientes en consolidación institucional, participación democrática y cabildeo por los derechos ciudadanos en México.
            </p>
          </div>

          {/* Quick interactive category filters for premium feel */}
          <div className="flex flex-wrap gap-2.5">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-lg text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-party-prd text-slate-950 shadow-md shadow-party-prd/15"
                    : "bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-750 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Interactive News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredNews.map((item) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35 }}
                onMouseEnter={() => setActiveCard(item.id)}
                onMouseLeave={() => setActiveCard(null)}
                className={`bg-white dark:bg-slate-900 border rounded-2xl p-6 sm:p-8 transition-all duration-300 flex flex-col justify-between relative group ${
                  activeCard === item.id
                    ? "border-party-prd/80 dark:border-party-prd shadow-xl dark:shadow-2xl shadow-party-prd/5"
                    : "border-slate-200 dark:border-slate-800"
                }`}
              >
                {/* Visual Accent Corner for active card selection matching political alignment */}
                <div className={`absolute top-0 left-0 w-16 h-1 bg-gradient-to-r from-party-morena to-party-prd rounded-tl-2xl transition-all duration-300 ${
                  activeCard === item.id ? "opacity-100 w-full" : "opacity-0"
                }`} />

                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-[10px] uppercase font-mono tracking-widest bg-party-prd text-slate-950 border border-slate-950/10 px-3 py-1 rounded-sm font-bold shadow-xs">
                      {item.category}
                    </span>
                    
                    <div className="flex items-center space-x-3 text-[11px] text-slate-500 dark:text-slate-450 font-mono">
                      {item.isHot && (
                        <span className="flex items-center space-x-1 font-bold text-red-500 bg-red-500/10 px-2 py-0.5 rounded-sm animate-pulse">
                          <Flame className="h-3.5 w-3.5" />
                          <span>¡Importante!</span>
                        </span>
                      )}
                      <span className="flex items-center space-x-1.5">
                        <Clock className="h-3.5 w-3.5" />
                        <span>{item.readTime}</span>
                      </span>
                    </div>
                  </div>

                  {item.imageUrl && (
                    <div className="mb-5 h-48 w-full rounded-xl overflow-hidden shadow-sm">
                      <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500" />
                    </div>
                  )}

                  <h3 className="font-display font-extrabold text-xl sm:text-2xl text-slate-900 dark:text-white tracking-tight leading-snug group-hover:text-party-prd-dark dark:group-hover:text-party-prd-dark transition-colors mb-4">
                    {item.title}
                  </h3>

                  <p className="font-sans text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-light leading-relaxed mb-6">
                    {item.summary}
                  </p>

                  {/* Bullet Highlights */}
                  <ul className="space-y-2 mb-8">
                    {item.highlights.map((high, i) => (
                      <li key={i} className="flex items-center space-x-2 text-xs text-slate-500 dark:text-slate-400 font-sans font-light">
                        <ChevronRight className="h-3.5 w-3.5 text-party-prd flex-shrink-0" />
                        <span>{high}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Footer source and verification link */}
                <div className="pt-4 border-t border-slate-100 dark:border-slate-850/60 flex items-center justify-between text-xs mt-auto">
                  <div className="flex items-center space-x-2 text-slate-500 dark:text-slate-400">
                    <Calendar className="h-4 w-4 text-party-morena" />
                    <span className="font-mono font-medium">{item.date}</span>
                  </div>

                  <a
                    href={item.sourceUrl}
                    target={item.sourceUrl.startsWith("#") ? "_self" : "_blank"}
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-1.5 font-mono text-xs uppercase tracking-wider font-bold text-brand-blue dark:text-party-prd hover:text-brand-blue-light dark:hover:text-white transition-colors cursor-pointer"
                  >
                    <span>Fuente: {item.officialSource}</span>
                    <ArrowRight className="h-3.5 w-3.5 transform group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>

        {/* Dynamic Info Banner under grid */}
        <div className="mt-14 p-5 bg-white dark:bg-slate-950/60 border border-slate-200 dark:border-slate-850 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 max-w-4xl mx-auto text-center sm:text-left shadow-md dark:shadow-none">
          <div className="flex items-center space-x-3 text-xs text-slate-600 dark:text-slate-300 font-sans font-light">
            <Bookmark className="h-5 w-5 text-party-prd flex-shrink-0" />
            <p>
              ¿Tiene comentarios sobre alguna de las gacetas de trabajo presentadas? Envíenos su parecer en el <strong className="text-slate-900 dark:text-white">Módulo de Participación</strong> de abajo.
            </p>
          </div>
          <button
            onClick={() => {
              const el = document.getElementById("voz-ciudadana");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            className="flex-shrink-0 bg-party-prd text-slate-950 text-xs font-mono font-bold uppercase tracking-wider px-4 py-2 rounded-lg hover:bg-slate-950 hover:text-white dark:hover:bg-white dark:hover:text-slate-950 transition-colors cursor-pointer"
          >
            Evaluar Ahora
          </button>
        </div>

      </div>
    </section>
  );
}

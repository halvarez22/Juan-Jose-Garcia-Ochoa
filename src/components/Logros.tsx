/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Gavel, ShieldCheck, Users, ExternalLink, ArrowUpRight } from "lucide-react";

export default function Logros() {
  const cards = [
    {
      id: "actividad-parlamentaria",
      icon: Gavel,
      title: "Diputado Federal (LIX Legislatura)",
      subtitle: "Actividad Parlamentaria",
      description: "Impulsor de iniciativas de gran impacto social, destacando la promoción y aceptación de la competencia de la Corte Penal Internacional en México.",
      link: "https://diputados.gob.mx",
      label: "Cámara de Diputados",
      colorClass: "border-t-brand-blue"
    },
    {
      id: "transparencia-derechos",
      icon: ShieldCheck,
      title: "Compromiso Institucional",
      subtitle: "Transparencia y Derechos Humanos",
      description: "Historial profesional impecable y transparente, validado bajo los más altos estándares de derechos ciudadanos y garantías individuales.",
      link: "https://cdhcm.org.mx",
      label: "Comisión de Derechos Humanos",
      colorClass: "border-t-brand-gold"
    },
    {
      id: "concertacion-politica",
      icon: Users,
      title: "Diálogo y Gobernanza CDMX",
      subtitle: "Concertación Política Actual",
      description: "Desempeño continuo en la administración pública como Subsecretario de Concertación Política, coordinando esfuerzos para garantizar la estabilidad y el orden democrático.",
      link: "https://cdmx.gob.mx",
      label: "Gobierno de la CDMX",
      colorClass: "border-t-brand-blue-light"
    }
  ];

  return (
    <section 
      id="resultados"
      className="py-24 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white relative transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-block bg-brand-blue/10 dark:bg-party-morena/30 text-brand-blue dark:text-party-prd font-mono text-xs px-3.5 py-1 rounded-sm uppercase tracking-wider font-bold">
            Logros & Iniciativas Oficiales
          </div>
          <h2 className="font-display font-black text-3.5xl sm:text-4.5xl text-slate-900 dark:text-white leading-tight">
            Transparencia y Resultados Verificables por la Nación
          </h2>
          <p className="font-sans text-sm sm:text-base text-slate-600 dark:text-slate-300 font-light leading-relaxed">
            Consulte la información oficial legitimada en portales públicos e institucionales sobre el desempeño legislativo y la representación ciudadana.
          </p>
        </div>

        {/* Responsive Layout Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cards.map((card, idx) => {
            const IconComponent = card.icon;
            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -8, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.08), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
                className={`bg-white dark:bg-slate-900 rounded-2xl p-7 flex flex-col justify-between border border-slate-200/80 dark:border-slate-800 shadow-md relative overflow-hidden group transition-all duration-300 border-t-4 ${card.colorClass}`}
              >
                <div>
                  {/* Decorative background shape */}
                  <div className="absolute top-0 right-0 w-16 h-16 bg-slate-50 dark:bg-slate-850 rounded-bl-3xl -z-0 transition-colors group-hover:bg-brand-blue/5" />
                  
                  {/* Icon */}
                  <div className="p-3.5 bg-slate-100 dark:bg-slate-800 text-brand-blue dark:text-party-prd rounded-xl inline-block mb-6 relative z-10 transition-colors group-hover:bg-brand-blue group-hover:text-white">
                    <IconComponent className="h-6 w-6" />
                  </div>

                  {/* Badges and details */}
                  <span className="block text-[11px] font-mono tracking-wider text-slate-400 uppercase font-bold mb-1">
                    {card.subtitle}
                  </span>
                  
                  <h3 className="font-display font-extrabold text-xl text-slate-900 dark:text-white tracking-tight mb-3">
                    {card.title}
                  </h3>

                  <p className="font-sans text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-light mb-8">
                    {card.description}
                  </p>
                </div>

                {/* Footer Link section of card */}
                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-semibold relative z-10">
                  <span className="text-slate-400 font-mono">{card.label}</span>
                  <a
                    href={card.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand-blue hover:text-brand-blue-light dark:text-party-prd dark:hover:text-party-prd-dark inline-flex items-center space-x-1 uppercase tracking-wide font-mono hover:underline cursor-pointer font-bold"
                  >
                    <span>Validar</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Dynamic Trust footer for Section */}
        <div className="mt-14 p-6 bg-slate-950 text-white rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 border border-slate-800 shadow-xl max-w-4xl mx-auto">
          <p className="text-xs text-slate-300 max-w-xl text-center sm:text-left font-light leading-relaxed">
            <strong className="text-brand-gold font-medium">Nota de Transparencia Pública:</strong> Todos los enlaces dirigen a dependencias públicas del gobierno mexicano o asociaciones autónomas oficiales, garantizando la certeza e integridad de la rendición de cuentas.
          </p>
          <div className="flex-shrink-0 text-xs px-4 py-2 border border-slate-800 bg-slate-900/60 font-mono uppercase tracking-wider text-slate-300 rounded-md">
            Garantía de Certidumbre
          </div>
        </div>

      </div>
    </section>
  );
}

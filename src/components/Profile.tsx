/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion } from "motion/react";
import { FileText, ExternalLink, GraduationCap, ShieldCheck, Milestone } from "lucide-react";

export default function Profile() {
  const [imageError, setImageError] = useState(false);
  const silPhotoUrl = "https://sil.gobernacion.gob.mx/Imagenes/Fotos/570205.jpg";

  return (
    <section 
      id="trayectoria"
      className="py-24 bg-white dark:bg-slate-950 text-slate-900 dark:text-white relative overflow-hidden transition-colors duration-300"
    >
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-party-morena via-party-prd to-brand-blue" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:items-center">
          
          {/* Visual Avatar / Profile Graphical representation (5 cols) */}
          <div className="lg:col-span-5 col-span-1 flex justify-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative w-full max-w-sm"
            >
              {/* Artistic geometric box symbolizing institutional weight and design craft */}
              <div className="absolute -inset-4 bg-slate-100 dark:bg-slate-900 rounded-3xl -rotate-2 scale-98 z-0 border border-slate-200 dark:border-slate-800" />
              <div className="absolute -inset-1 bg-gradient-to-tr from-party-morena to-party-prd rounded-3xl opacity-15 blur-md" />
              
              <div className="relative bg-slate-50 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800/80 rounded-3xl p-6 sm:p-8 shadow-xl text-center z-10 overflow-hidden">
                {/* Official Photo frame with political theme color accent */}
                <div className="mb-6 mx-auto relative group">
                  <div className="absolute -inset-1.5 bg-gradient-to-tr from-party-prd via-brand-blue to-party-morena rounded-2xl opacity-75 group-hover:opacity-100 transition-opacity blur-xs" />
                  <div className="relative w-44 h-56 mx-auto bg-slate-200 rounded-xl overflow-hidden shadow-inner flex items-center justify-center">
                    {!imageError ? (
                      <img
                        src={silPhotoUrl}
                        alt="Juan José García Ochoa - Legislador Oficial SIL"
                        referrerPolicy="no-referrer"
                        onError={() => setImageError(true)}
                        className="w-full h-full object-cover object-top scale-102 hover:scale-108 transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-brand-blue to-brand-blue-dark flex items-center justify-center text-white font-display text-4xl font-extrabold">
                        JG
                      </div>
                    )}
                  </div>
                  <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-slate-950 text-party-prd border border-slate-800 text-[9px] font-mono uppercase tracking-wider py-1 px-3 rounded-full font-bold shadow-md">
                    Foto SIL Oficial
                  </div>
                </div>
                
                <h3 className="font-display font-extrabold text-xl text-slate-900 dark:text-white tracking-tight mt-3">
                  Juan José García Ochoa
                </h3>
                <div className="flex items-center justify-center space-x-1.5 mt-1">
                  <span className="inline-block w-2.5 h-2.5 rounded-full bg-party-prd" title="Coordinación PRD" />
                  <span className="inline-block w-2.5 h-2.5 rounded-full bg-party-morena" title="Coordinación CDMX Gob" />
                  <p className="text-xs font-mono uppercase tracking-wider text-brand-blue dark:text-brand-gold font-bold">
                    Especialista en Concertación Política
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-slate-200/80 dark:border-slate-800 space-y-4 text-left">
                  <div className="flex items-center space-x-3 text-slate-700 dark:text-slate-300">
                    <GraduationCap className="h-5 w-5 text-party-prd-dark dark:text-party-prd flex-shrink-0" />
                    <span className="text-xs font-sans font-medium">Sólida Formación Humana y Académica</span>
                  </div>
                  <div className="flex items-center space-x-3 text-slate-700 dark:text-slate-300">
                    <ShieldCheck className="h-5 w-5 text-party-morena flex-shrink-0" />
                    <span className="text-xs font-sans font-medium">Historial Público de Integridad y Diálogo</span>
                  </div>
                  <div className="flex items-center space-x-3 text-slate-700 dark:text-slate-300">
                    <Milestone className="h-5 w-5 text-brand-blue-light flex-shrink-0" />
                    <span className="text-xs font-sans font-medium">Ex Diputado Federal (LIX Legislatura)</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Profile Details Copy (7 cols) */}
          <div className="lg:col-span-7 col-span-1 space-y-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="space-y-4"
            >
              <div className="inline-block bg-slate-100 dark:bg-slate-900 text-brand-blue dark:text-party-prd px-3.5 py-1 rounded-sm font-mono text-xs uppercase tracking-widest font-bold">
                Quién Soy
              </div>
              
              <h2 className="font-display font-extrabold text-3xl sm:text-4.5xl leading-tight text-slate-900 dark:text-white">
                Experiencia y Sólida Formación al Servicio de la Ciudadanía
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-slate-700 dark:text-slate-300 font-sans text-sm sm:text-base leading-relaxed space-y-4 font-light"
            >
              <p>
                La concertación política no es simplement el arte de negociar; es la responsabilidad de construir canales de diálogo donde parezcan imposibles, para traducirlos en un marco legal firme y protector del ciudadano.
              </p>
              <p>
                Como ex Diputado Federal de la LIX Legislatura, he impulsado reformas medulares con un enfoque directo en el desarrollo civil, los derechos humanos y la transparencia institucional. Mi labor académica y profesional combina el rigor metodológico, la gobernanza participativa y la entrega inquebrantable a las causas justas de México.
              </p>
              <p>
                A través del entendimiento plural de la sociedad civil y el consenso, hemos consolidado transformaciones que protegen de forma irrestricta a las familias mexicanas. Mi labor es continuar abriendo espacios para que los ciudadanos dejen de ser espectadores de la vida pública y se conviertan en autores de su propio destino legal.
              </p>
            </motion.div>

            {/* Official Validation Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="pt-4 flex flex-col sm:flex-row gap-4"
            >
              <a
                href="http://gobernacion.gob.mx"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-slate-950 hover:bg-slate-900 dark:bg-slate-900 dark:hover:bg-slate-800 text-white font-sans font-semibold px-5 py-3.5 rounded-lg inline-flex items-center justify-center space-x-2.5 transition-colors shadow-sm cursor-pointer text-xs uppercase tracking-wider"
              >
                <FileText className="h-4.5 w-4.5 text-brand-gold-light dark:text-party-prd" />
                <span>Ver Perfil de Legislador Oficial (SIL)</span>
              </a>

              <a
                href="https://wikipedia.org"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-850 text-slate-800 dark:text-white font-sans font-semibold px-5 py-3.5 rounded-lg inline-flex items-center justify-center space-x-2.5 transition-colors shadow-sm cursor-pointer border border-slate-300/60 dark:border-slate-800 text-xs uppercase tracking-wider"
              >
                <ExternalLink className="h-4.5 w-4.5 text-brand-blue" />
                <span>Consultar Reseña en Wikipedia</span>
              </a>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}

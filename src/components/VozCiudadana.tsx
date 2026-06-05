/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Star, Send, ShieldAlert, CheckCircle2, MessageSquare, Info, Users2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { CitizenProposal, SurveyFormState } from "../types";

// Seed data to give a realistic interactive feel
const INITIAL_FEEDBACKS: CitizenProposal[] = [
  {
    id: "seed-1",
    name: "Margarita Torres",
    email: "margarita@ejemplo.com",
    rating: 5,
    priority: "Derechos Humanos",
    proposal: "Es de vital importancia dar seguimiento a la instrumentación local de la Corte Penal Internacional y robustecer las defensorías públicas locales.",
    createdAt: "Ayer, 14:32",
  },
  {
    id: "seed-2",
    name: "Carlos Mendoza S.",
    email: "carlos@ejemplo.com",
    rating: 4,
    priority: "Diálogo Comunitario",
    proposal: "Establecer mesas semanales directas de concertación entre las juntas comunales y los legisladores para resolver reclamos territoriales directamente.",
    createdAt: "Hace 2 días, 09:15",
  },
  {
    id: "seed-3",
    name: "Dra. Elena Ruiz",
    email: "eruiz@ejemplo.com",
    rating: 5,
    priority: "Transparencia Gubernamental",
    proposal: "Digitalizar los registros de votaciones legislativas para que los representados sepamos en tiempo real con qué criterio votan los diputados en la cámara.",
    createdAt: "Hace 3 días, 18:40",
  }
];

export default function VozCiudadana() {
  const [feedbacks, setFeedbacks] = useState<CitizenProposal[]>([]);
  const [formData, setFormData] = useState<SurveyFormState>({
    name: "",
    email: "",
    rating: 0,
    priority: "",
    proposal: "",
    agreedToPrivacy: false
  });

  const [hoverRating, setHoverRating] = useState<number>(0);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successSubmit, setSuccessSubmit] = useState<boolean>(false);
  const [showPrivacyClause, setShowPrivacyClause] = useState<boolean>(false);

  // Load from localStorage or seeding
  useEffect(() => {
    const stored = localStorage.getItem("garcia_ochoa_proposals");
    if (stored) {
      try {
        setFeedbacks(JSON.parse(stored));
      } catch (err) {
        setFeedbacks(INITIAL_FEEDBACKS);
      }
    } else {
      setFeedbacks(INITIAL_FEEDBACKS);
    }
  }, []);

  const handleRatingClick = (val: number) => {
    setFormData((prev) => ({ ...prev, rating: val }));
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, agreedToPrivacy: e.target.checked }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    // Validate entries
    if (!formData.name.trim()) {
      setErrorMessage("Por favor, ingrese su nombre.");
      return;
    }
    if (!formData.email.trim() || !formData.email.includes("@")) {
      setErrorMessage("Por favor, ingrese un correo electrónico válido.");
      return;
    }
    if (formData.rating === 0) {
      setErrorMessage("Por favor, otorgue una evaluación de desempeño (estrellas).");
      return;
    }
    if (!formData.priority) {
      setErrorMessage("Por favor, seleccione una prioridad en la concertación política.");
      return;
    }
    if (!formData.proposal.trim()) {
      setErrorMessage("Por favor, proporcione su propuesta o comentario ciudadano.");
      return;
    }
    if (!formData.agreedToPrivacy) {
      setErrorMessage("Debe aceptar el aviso de privacidad para canalizar su propuesta oficialmente.");
      return;
    }

    // Submit successful, create new item
    const newProposal: CitizenProposal = {
      id: "user-" + Date.now(),
      name: formData.name.trim(),
      email: formData.email.trim(),
      rating: formData.rating,
      priority: formData.priority,
      proposal: formData.proposal.trim(),
      createdAt: "Recién enviado",
      isCustom: true
    };

    const updatedFeedbacks = [newProposal, ...feedbacks];
    setFeedbacks(updatedFeedbacks);
    localStorage.setItem("garcia_ochoa_proposals", JSON.stringify(updatedFeedbacks));

    setSuccessSubmit(true);
    
    // Reset form fields but keep stats
    setFormData({
      name: "",
      email: "",
      rating: 0,
      priority: "",
      proposal: "",
      agreedToPrivacy: false
    });
  };

  const resetSurveyView = () => {
    setSuccessSubmit(false);
  };

  // Stats calculation for display
  const averageRating = feedbacks.length > 0
    ? (feedbacks.reduce((sum, item) => sum + item.rating, 0) / feedbacks.length).toFixed(1)
    : "5.0";

  return (
    <section 
      id="voz-ciudadana"
      className="py-24 bg-white dark:bg-slate-950 text-slate-900 dark:text-white border-t border-slate-100 dark:border-slate-900 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-block bg-brand-gold/10 dark:bg-party-prd/30 text-brand-gold-dark dark:text-party-prd font-mono text-xs px-3 py-1 rounded-sm uppercase tracking-wider font-bold">
            Canal Participativo Activo
          </div>
          <h2 className="font-display font-black text-3.5xl sm:text-4.5xl text-slate-900 dark:text-white leading-tight">
            Voz Ciudadana y Evaluación Directa
          </h2>
          <p className="font-sans text-sm sm:text-base text-slate-600 dark:text-slate-300 font-light leading-relaxed">
            Ejerza su derecho a auditar, calificar y proponer soluciones para la agenda ciudadana. Sus datos se canalizan bajo estricto carácter confidencial y estadístico.
          </p>
        </div>

        {/* Form and List Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Survey Submission Card (7 cols) */}
          <div className="lg:col-span-7 col-span-1">
            <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-6 sm:p-9 shadow-lg relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-blue/5 rounded-bl-[100px] -z-0 pointer-events-none" />

              <h3 className="font-display font-extrabold text-2xl text-slate-900 dark:text-white mb-2 flex items-center space-x-2 relative z-10">
                <MessageSquare className="h-5.5 w-5.5 text-brand-blue dark:text-party-prd" />
                <span>Formulario de Propuesta Ciudadana</span>
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-sans font-light mb-6">
                Complete el formulario a continuación para registrar sus comentarios legislativos directamente en el portal de consensos.
              </p>

              <AnimatePresence mode="wait">
                {successSubmit ? (
                  /* Success View */
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="py-12 text-center space-y-5"
                  >
                    <div className="inline-flex p-3.5 bg-green-100 dark:bg-green-950/40 text-green-700 dark:text-green-400 rounded-full">
                      <CheckCircle2 className="h-10 w-10 animate-bounce" />
                    </div>
                    <div className="space-y-2">
                      <h4 className="font-display font-bold text-xl text-slate-900 dark:text-white">
                        ¡Evaluación y Propuesta Recibidas!
                      </h4>
                      <p className="font-sans text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto leading-relaxed">
                        Muchas gracias por su valiosa participación. Su aportación ha sido incorporada al tablero abierto de opinión comunitaria y se considerará de forma prioritaria en nuestra agenda de consenso institucional.
                      </p>
                    </div>

                    <div className="pt-2">
                      <button
                        onClick={resetSurveyView}
                        className="bg-brand-blue hover:bg-brand-blue-light dark:bg-party-morena dark:hover:bg-party-morena-dark text-white font-sans font-bold py-2.5 px-6 rounded-lg text-xs tracking-wider uppercase transition-colors shadow-xs hover:shadow-md cursor-pointer"
                      >
                        Enviar Otra Propuesta
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  /* Form View */
                  <motion.form 
                    onSubmit={handleSubmit}
                    className="space-y-6 relative z-10"
                    aria-label="Formulario de evaluación"
                  >
                    {errorMessage && (
                      <div className="p-4 bg-red-50 dark:bg-red-950/40 text-red-800 dark:text-red-200 border-l-4 border-red-500 rounded-r-md text-xs font-semibold flex items-center space-x-2">
                        <ShieldAlert className="h-5 w-5 text-red-500 flex-shrink-0" />
                        <span>{errorMessage}</span>
                      </div>
                    )}

                    {/* Personal Info Group */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="name-input" className="block text-xs font-mono uppercase tracking-wider text-slate-700 dark:text-slate-300 font-bold mb-1.5">
                          Su Nombre Completo
                        </label>
                        <input
                          id="name-input"
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          autoComplete="name"
                          className="w-full bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-lg px-4 py-2.5 text-sm focus:border-brand-blue focus:ring-1 focus:ring-brand-blue outline-hidden transition-all text-slate-900 dark:text-white"
                          placeholder="Ej. Juan José"
                        />
                      </div>
                      <div>
                        <label htmlFor="email-input" className="block text-xs font-mono uppercase tracking-wider text-slate-700 dark:text-slate-300 font-bold mb-1.5">
                          Su Correo de Confirmación
                        </label>
                        <input
                          id="email-input"
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          autoComplete="email"
                          className="w-full bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-lg px-4 py-2.5 text-sm focus:border-brand-blue focus:ring-1 focus:ring-brand-blue outline-hidden transition-all text-slate-900 dark:text-white"
                          placeholder="correo@ejemplo.com"
                        />
                      </div>
                    </div>

                    {/* Star Rating System */}
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-slate-700 dark:text-slate-300 font-bold mb-1.5">
                        Evaluación del Desempeño Legislativo
                      </label>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 font-sans font-light -mt-1.5 mb-3">
                        Haga clic para otorgar entre 1 y 5 estrellas al esfuerzo de concertación.
                      </p>
                      
                      <div className="flex items-center space-x-2">
                        {[1, 2, 3, 4, 5].map((starVal) => {
                          const isActive = starVal <= (hoverRating || formData.rating);
                          return (
                            <button
                              type="button"
                              key={starVal}
                              onClick={() => handleRatingClick(starVal)}
                              onMouseEnter={() => setHoverRating(starVal)}
                              onMouseLeave={() => setHoverRating(0)}
                              className="focus:outline-hidden hover:scale-115 transition-transform p-1 cursor-pointer"
                              aria-label={`Calificar con ${starVal} estrellas`}
                            >
                              <Star
                                className={`h-8 w-8 transition-colors duration-250 ${
                                  isActive
                                    ? "fill-brand-gold text-brand-gold drop-shadow-sm"
                                    : "text-slate-300 dark:text-slate-750"
                                }`}
                              />
                            </button>
                          );
                        })}
                        <span className="text-xs font-mono font-bold text-slate-500 dark:text-slate-400 ml-3">
                          {formData.rating > 0 ? `(${formData.rating}/5 estrellas)` : "(Sin calificar)"}
                        </span>
                      </div>
                    </div>

                    {/* Multiple-choice Priority selector */}
                    <div>
                      <label htmlFor="priority-select" className="block text-xs font-mono uppercase tracking-wider text-slate-700 dark:text-slate-300 font-bold mb-1.5">
                        ¿Cuál considera que debe ser la prioridad en la concertación política actual?
                      </label>
                      <select
                        id="priority-select"
                        name="priority"
                        value={formData.priority}
                        onChange={handleInputChange}
                        className="w-full bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-lg px-4 py-3 text-sm focus:border-brand-blue focus:ring-1 focus:ring-brand-blue outline-hidden transition-all text-slate-900 dark:text-white font-medium"
                      >
                        <option value="">-- Seleccione una prioridad --</option>
                        <option value="Derechos Humanos">Derechos Humanos - Fortalecimiento del marco legal protector</option>
                        <option value="Diálogo Comunitario">Diálogo Comunitario - Atención a movimientos locales</option>
                        <option value="Transparencia Gubernamental">Transparencia Gubernamental - Rendición de cuentas abierta</option>
                        <option value="Reformas Legales">Reformas Legales - Modernización de leyes institucionales</option>
                      </select>
                    </div>

                    {/* Proposal Open Space */}
                    <div>
                      <label htmlFor="proposal-input" className="block text-xs font-mono uppercase tracking-wider text-slate-700 dark:text-slate-300 font-bold mb-1.5">
                        Propuestas y Comentarios Ciudadanos
                      </label>
                      <textarea
                        id="proposal-input"
                        name="proposal"
                        rows={4}
                        value={formData.proposal}
                        onChange={handleInputChange}
                        className="w-full bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-lg px-4 py-3 text-sm focus:border-brand-blue focus:ring-1 focus:ring-brand-blue outline-hidden transition-all text-slate-900 dark:text-white resize-none"
                        placeholder="Escriba aquí de forma detallada su recomendación, proyecto de ley o crítica de gestión..."
                      />
                    </div>

                    {/* Privacy Agreement & Accordion */}
                    <div className="space-y-2">
                      <div className="flex items-start space-x-3">
                        <input
                          id="privacy-chk"
                          type="checkbox"
                          checked={formData.agreedToPrivacy}
                          onChange={handleCheckboxChange}
                          className="mt-1 h-4 w-4 text-brand-blue border-slate-300 rounded-sm focus:ring-brand-blue cursor-pointer"
                        />
                        <label htmlFor="privacy-chk" className="text-xs text-slate-600 dark:text-slate-300 font-sans cursor-pointer">
                          Acepto el <strong className="text-brand-blue dark:text-party-prd">Aviso de Privacidad</strong>. Mis aportaciones serán utilizadas bajo anonimato con fines netamente estadísticos e institucionales de participación democrática.
                        </label>
                      </div>

                      {/* Micro accordion trigger */}
                      <div className="pl-7">
                        <button
                          type="button"
                          onClick={() => setShowPrivacyClause(!showPrivacyClause)}
                          className="text-[10px] uppercase font-mono tracking-wider font-semibold text-brand-blue dark:text-party-prd hover:underline inline-flex items-center space-x-1 cursor-pointer"
                        >
                          <Info className="h-3 w-3" />
                          <span>{showPrivacyClause ? "Ocultar detalles de confidencialidad" : "Ver detalles de confidencialidad"}</span>
                        </button>
                        
                        <AnimatePresence>
                          {showPrivacyClause && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              className="mt-2 text-[10px] text-slate-500 bg-white dark:bg-slate-950 p-3 rounded-lg border border-slate-200 dark:border-slate-800 leading-relaxed font-mono"
                            >
                              Confidencialidad Absoluta: Su dirección de correo nunca será publicada externamente. Las calificaciones consolidadas alimentan una base estadística que permite orientar propuestas de ley, preservando al 100% las garantías de seguridad informática de los ciudadanos.
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>

                    {/* Submit Button & Motion */}
                    <div className="pt-2">
                      <motion.button
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.97 }}
                        type="submit"
                        className="w-full bg-brand-blue dark:bg-party-morena hover:bg-brand-blue-dark dark:hover:bg-party-morena-dark text-white font-sans font-bold py-3.5 rounded-xl transition-all shadow-md inline-flex items-center justify-center space-x-2 cursor-pointer text-sm tracking-wide"
                      >
                        <Send className="h-4.5 w-4.5" />
                        <span>Enviar mi Evaluación Oficial</span>
                      </motion.button>
                    </div>

                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Social validation / Live feed of submitted proposals (5 cols) */}
          <div className="lg:col-span-5 col-span-1 space-y-6">
            
            {/* Realtime stats card */}
            <div className="bg-slate-900 text-white rounded-2xl p-6 border border-slate-800 dark:border-slate-850 shadow-lg relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-brand-gold/10 rounded-full blur-xl" />
              
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <Users2 className="h-4.5 w-4.5 text-brand-gold" />
                  <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 font-bold">Estado del Portal</span>
                </div>
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-3xl font-display font-extrabold text-white">{feedbacks.length}</p>
                  <p className="text-[10px] text-slate-400 font-sans uppercase font-bold">Participaciones</p>
                </div>
                <div>
                  <p className="text-3xl font-display font-extrabold text-brand-gold flex items-center">
                    {averageRating}
                    <Star className="h-5 w-5 fill-brand-gold text-brand-gold ml-1 inline-block" />
                  </p>
                  <p className="text-[10px] text-slate-400 font-sans uppercase font-bold">Satisfacción Promedio</p>
                </div>
              </div>
            </div>

            {/* List Header */}
            <div>
              <h4 className="font-display font-extrabold text-lg text-slate-900 dark:text-white flex items-center space-x-2">
                <span>Tablero Abierto de Propuestas Ciudadanas</span>
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-sans font-light mt-0.5">
                Últimas aportaciones ratificadas por los ciudadanos a nivel nacional.
              </p>
            </div>

            {/* Feed Stream */}
            <div className="space-y-4 max-h-[460px] overflow-y-auto pr-2 custom-scrollbar">
              <AnimatePresence initial={false}>
                {feedbacks.map((item) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.35 }}
                    className={`p-4 rounded-xl border transition-all duration-300 ${
                      item.isCustom
                        ? "bg-brand-blue/5 dark:bg-party-morena/10 border-brand-blue/30 dark:border-party-morena/30"
                        : "bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800"
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="font-display font-bold text-xs text-slate-900 dark:text-white block">
                          {item.name}
                          {item.isCustom && (
                            <span className="bg-brand-blue dark:bg-party-prd text-white dark:text-slate-950 text-[8px] font-mono px-1.5 py-0.5 rounded-sm ml-2 font-bold uppercase">
                              Mi Propuesta
                            </span>
                          )}
                        </span>
                        <span className="text-[10px] font-mono bg-slate-200/60 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-2 py-0.5 rounded-md mt-1 inline-block font-semibold">
                          Prioridad: {item.priority}
                        </span>
                      </div>
                      <div className="flex items-center space-x-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`h-3 w-3 ${
                              i < item.rating
                                ? "fill-brand-gold text-brand-gold"
                                : "text-slate-200 dark:text-slate-800"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-xs text-slate-650 dark:text-slate-300 leading-relaxed font-sans font-light mt-2.5">
                      "{item.proposal}"
                    </p>
                    <div className="mt-2.5 pt-2 border-t border-slate-200/50 dark:border-slate-800/80 flex justify-between items-center text-[9px] text-slate-400 dark:text-slate-500 font-mono">
                      <span>Correo Verificado</span>
                      <span>{item.createdAt}</span>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

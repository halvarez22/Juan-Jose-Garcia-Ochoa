/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { Linkedin, Mail, ExternalLink, ShieldCheck, Landmark, Share2, Facebook, Twitter, MessageCircle, Copy, Check } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [copied, setCopied] = useState(false);

  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const shareUrl = typeof window !== "undefined" ? window.location.href : "https://juanjosegarciaochoa.mx";
  const shareText = "Consulte el portal de Juan José García Ochoa - Trayectoria, Compromiso y Resultados:";

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Error al copiar enlace:", err);
    }
  };

  const shareLinks = [
    {
      name: "Twitter/X",
      icon: Twitter,
      url: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`,
      color: "hover:bg-slate-900 hover:text-white dark:hover:bg-slate-800 dark:hover:text-white",
    },
    {
      name: "Facebook",
      icon: Facebook,
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
      color: "hover:bg-blue-600 hover:text-white dark:hover:bg-blue-700",
    },
    {
      name: "WhatsApp",
      icon: MessageCircle,
      url: `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText + " " + shareUrl)}`,
      color: "hover:bg-green-500 hover:text-white dark:hover:bg-green-600",
    },
  ];

  return (
    <footer 
      id="contacto"
      className="bg-slate-100 dark:bg-slate-950 text-slate-800 dark:text-white pt-16 pb-12 relative overflow-hidden transition-colors duration-300 border-t border-slate-200 dark:border-transparent"
    >
      {/* Structural bottom bar anchor */}
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-party-morena via-party-prd to-brand-blue" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 border-b border-slate-200 dark:border-slate-800 pb-12">
          
          {/* Main title brand info */}
          <div className="md:col-span-5 col-span-1 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-brand-blue rounded-lg text-white">
                <Landmark className="h-5 w-5" />
              </div>
              <div>
                <span className="font-display font-black text-lg sm:text-xl tracking-tight block text-slate-900 dark:text-white">
                  Juan José García Ochoa
                </span>
                <span className="text-[10px] tracking-wider uppercase font-mono text-brand-blue dark:text-brand-gold-light block -mt-1 font-medium">
                  Concertación política y gobernabilidad
                </span>
              </div>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 font-sans leading-relaxed max-w-sm font-light">
              Servicio público con entrega, diálogo de consensos, rendición de cuentas integral y compromiso incondicional con los principios fundamentales de la democracia constitucional.
            </p>

            {/* Social Sharing Component */}
            <div className="pt-2 space-y-2.5">
              <span className="text-[10px] tracking-wider uppercase font-mono text-slate-500 dark:text-slate-400 font-bold flex items-center gap-1.5">
                <Share2 className="h-3.5 w-3.5 text-brand-blue dark:text-party-prd" />
                Compartir Portal
              </span>
              <div className="flex flex-wrap items-center gap-2">
                {shareLinks.map((link) => {
                  const Icon = link.icon;
                  return (
                    <a
                      key={link.name}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={`Compartir en ${link.name}`}
                      className={`p-2 rounded-lg bg-slate-200/50 dark:bg-slate-900/60 border border-slate-300 dark:border-slate-800 text-slate-700 dark:text-slate-300 transition-all duration-300 ${link.color} cursor-pointer inline-flex items-center justify-center`}
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  );
                })}
                <button
                  onClick={handleCopy}
                  title="Copiar enlace"
                  className="p-2 rounded-lg bg-slate-200/50 dark:bg-slate-900/60 border border-slate-300 dark:border-slate-800 text-slate-700 dark:text-slate-300 transition-all duration-300 hover:bg-brand-blue hover:text-white dark:hover:bg-party-prd dark:hover:text-slate-950 cursor-pointer inline-flex items-center justify-center"
                >
                  {copied ? <Check className="h-4 w-4 text-green-650 dark:text-green-400 animate-pulse" /> : <Copy className="h-4 w-4" />}
                </button>
                {copied && (
                  <span className="text-[10px] font-mono font-bold text-green-650 dark:text-green-400 animate-pulse">
                    ¡Enlace copiado!
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Quick navigational links */}
          <div className="md:col-span-3 col-span-1 space-y-4">
            <h4 className="font-display font-extrabold text-sm uppercase tracking-wider text-slate-900 dark:text-slate-200">
              Navegación
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-600 dark:text-slate-400 font-sans font-medium">
              <li>
                <button 
                  onClick={() => handleScrollTo("hero")} 
                  className="hover:text-brand-blue dark:hover:text-brand-gold-light transition-colors hover:underline cursor-pointer"
                >
                  Inicio
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleScrollTo("trayectoria")} 
                  className="hover:text-brand-blue dark:hover:text-brand-gold-light transition-colors hover:underline cursor-pointer"
                >
                  Trayectoria Legislativa
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleScrollTo("resultados")} 
                  className="hover:text-brand-blue dark:hover:text-brand-gold-light transition-colors hover:underline cursor-pointer"
                >
                  Logros & Transparencia
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleScrollTo("noticias")} 
                  className="hover:text-brand-blue dark:hover:text-brand-gold-light transition-colors hover:underline cursor-pointer"
                >
                  Noticias Recientes
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleScrollTo("voz-ciudadana")} 
                  className="hover:text-brand-blue dark:hover:text-brand-gold-light transition-colors hover:underline cursor-pointer"
                >
                  Canal Voz Ciudadana
                </button>
              </li>
            </ul>
          </div>

          {/* Verification section */}
          <div className="md:col-span-4 col-span-1 space-y-5">
            <h4 className="font-display font-extrabold text-sm uppercase tracking-wider text-slate-900 dark:text-slate-200">
              Canales Profesionales y Verificación
            </h4>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-brand-blue hover:bg-brand-blue-dark text-white font-sans font-semibold px-4.5 py-3 rounded-lg flex items-center justify-center space-x-2 transition-all shadow-sm cursor-pointer text-xs uppercase tracking-wider"
              >
                <Linkedin className="h-4.5 w-4.5" />
                <span>Perfil Verificado</span>
              </a>

              <a
                href="mailto:halvareznet@gmail.com"
                className="bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-300 font-sans px-4.5 py-3 rounded-lg flex items-center justify-center space-x-2 transition-all border border-slate-300 dark:border-slate-800 cursor-pointer text-xs font-semibold"
              >
                <Mail className="h-4.5 w-4.5 text-brand-blue dark:text-brand-gold" />
                <span>Contacto Directo</span>
              </a>
            </div>

            <div className="flex items-center space-x-2 text-[10px] text-slate-500 dark:text-slate-400 font-mono">
              <ShieldCheck className="h-4.5 w-4.5 text-brand-blue dark:text-brand-gold-light flex-shrink-0" />
              <span>Protección estadística bajo protocolo de transparencia</span>
            </div>
          </div>

        </div>

        {/* Bottom footer bar disclaimer */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-slate-500 dark:text-slate-500 font-mono">
          <p>© {currentYear} Juan José García Ochoa. Todos los derechos reservados.</p>
          <div className="flex space-x-4">
            <a href="http://gobernacion.gob.mx" target="_blank" rel="noopener noreferrer" className="hover:text-slate-700 dark:hover:text-slate-300 hover:underline inline-flex items-center space-x-1">
              <span>SIL Gobernación</span>
              <ExternalLink className="h-2.5 w-2.5" />
            </a>
            <a href="https://wikipedia.org" target="_blank" rel="noopener noreferrer" className="hover:text-slate-900 dark:hover:text-slate-300 hover:underline inline-flex items-center space-x-1">
              <span>Wikipedia</span>
              <ExternalLink className="h-2.5 w-2.5" />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}

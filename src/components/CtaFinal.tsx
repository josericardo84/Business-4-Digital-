/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ArrowUpRight, ShieldCheck, MapPin, Sparkles } from 'lucide-react';

interface CtaFinalProps {
  onOpenDiagnostic: () => void;
}

export default function CtaFinal({ onOpenDiagnostic }: CtaFinalProps) {
  return (
    <section className="relative py-24 bg-gradient-to-t from-black via-neutral-950 to-neutral-950 overflow-hidden select-none">
      
      {/* Background ambient lighting glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-red-600/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10 text-center space-y-8">
        
        <div className="space-y-4">
          <span className="text-xs font-mono font-bold uppercase tracking-[0.25em] text-red-500 bg-red-500/10 px-3.5 py-1 rounded-full border border-red-500/20 inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            Decisão Estratégica • Vagas Limitadas
          </span>
          
          {/* Explicit core title requested */}
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-display font-medium tracking-tight text-white leading-tight max-w-4xl mx-auto">
            Sua empresa está perdendo oportunidades sem perceber.
          </h2>
          
          {/* Explicit core subtitle requested */}
          <p className="max-w-2xl mx-auto text-base sm:text-lg text-neutral-400 font-sans leading-relaxed">
            Solicite um diagnóstico estratégico e descubra os gargalos que estão impedindo seu crescimento.
          </p>
        </div>

        {/* Centralised trigger */}
        <div className="pt-2 flex flex-col items-center justify-center gap-4">
          <button
            onClick={onOpenDiagnostic}
            id="cta-final-action-btn"
            className="w-full sm:w-auto px-10 py-5 bg-red-600 hover:bg-red-700 text-white font-display font-bold text-xs uppercase tracking-widest rounded-xl shadow-2xl shadow-red-950/50 hover:shadow-red-650/20 transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer flex items-center justify-center gap-3"
          >
            QUERO MEU DIAGNÓSTICO ESTRATÉGICO
            <ArrowUpRight className="w-4 h-4 text-white" />
          </button>
          
          <div className="flex flex-col sm:flex-row items-center gap-6 text-[10px] font-mono text-neutral-500 pt-2">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-4 h-4 text-red-500" />
              Diagnóstico 100% Confidencial (LGPD)
            </span>
            <span className="hidden sm:inline">|</span>
            <span className="flex items-center gap-1">
              <MapPin className="w-4 h-4 text-red-500" />
              Prioridade Local - Baixada Santista
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { ShieldAlert, CheckCircle2, Zap, AlertCircle, HelpCircle, XCircle } from 'lucide-react';

export default function ComparativeSection() {
  return (
    <section id="comparativo" className="py-24 bg-black border-t border-neutral-900/60 relative overflow-hidden select-none">
      
      {/* Decorative vertical divider line at background */}
      <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[1px] bg-gradient-to-b from-transparent via-neutral-900 to-transparent pointer-events-none hidden lg:block"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-mono font-bold uppercase tracking-[0.25em] text-red-500 bg-red-500/10 px-3.5 py-1 rounded-full border border-red-500/20">
            Diagnóstico de Maturidade Comercial
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-medium text-white tracking-tight leading-tight">
            Sua empresa está crescendo por estratégia ou por sorte?
          </h2>
          <p className="text-neutral-400 font-sans text-sm sm:text-base leading-relaxed">
            Compare o modelo de atração reativo e espontâneo com a engenharia previsível de novos negócios que implementamos.
          </p>
        </div>

        {/* Premium Comparative Table / Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch pt-2">
          
          {/* Card left side: EMPRESA REATIVA (High Contrast, Alert / Grey borders) */}
          <div className="p-6 sm:p-8 rounded-2xl bg-neutral-950 border border-neutral-900 hover:border-neutral-800 transition-all flex flex-col justify-between space-y-6 relative overflow-hidden group">
            {/* Top red warning slide */}
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-neutral-700/60"></div>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4 border-b border-neutral-900 pb-4">
                <div className="p-2.5 bg-neutral-900 border border-neutral-800 rounded-xl text-neutral-500">
                  <ShieldAlert className="w-5 h-5 text-neutral-400" />
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold tracking-widest text-neutral-500 uppercase">
                    MÉTODO TRADICIONAL
                  </span>
                  <h3 className="text-lg font-display font-extrabold text-neutral-300">
                    EMPRESA REATIVA
                  </h3>
                </div>
              </div>

              {/* Bullet list of reactives */}
              <ul className="space-y-4">
                {[
                  { text: 'Vive de indicações esporádicas no ambiente presencial.', desc: 'Seu faturamento é instável e vulnerável a flutuações sazonais.' },
                  { text: 'Faz postagens orgânicas em redes sociais esperando milagres.', desc: 'Foco em métricas estéticas de engajamento que não pagam contas.' },
                  { text: 'Busca seguidores e curtidas sem segmentação clara de leads.', desc: 'Audiência genérica que não tem poder aquisitivo ou real interesse.' },
                  { text: 'Reage ao mercado e aos concorrentes apenas após perder vendas.', desc: 'Falta de inovação prévia ou adaptação à inteligência de dados.' },
                  { text: 'Cresce quando dá, sob dependência absoluta do acaso.', desc: 'Inexistência de previsibilidade de escala e metas comerciais.' }
                ].map((item, index) => (
                  <li key={index} className="flex gap-4.5 items-start">
                    <XCircle className="w-5 h-5 text-neutral-600 shrink-0 mt-0.5" />
                    <div className="space-y-0.5">
                      <p className="text-sm font-display font-bold text-neutral-400">{item.text}</p>
                      <p className="text-xs text-neutral-500 font-sans leading-relaxed">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-neutral-900 text-xs font-mono text-neutral-600">
              * Risco Operacional: Alto • Crescimento: Esporádico
            </div>
          </div>

          {/* Card right side: EMPRESA ESTRATÉGICA (Premium Red / Radiant glow) */}
          <div className="p-6 sm:p-8 rounded-2xl bg-neutral-950 border border-red-950/50 hover:border-red-650/30 transition-all flex flex-col justify-between space-y-6 relative overflow-hidden group shadow-2xl shadow-red-950/5">
            {/* Top glowing red indicator line */}
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-red-600"></div>
            <div className="absolute -top-10 -right-10 w-28 h-28 bg-red-600/5 rounded-full blur-2xl"></div>

            <div className="space-y-6">
              <div className="flex items-center gap-4 border-b border-red-950/20 pb-4">
                <div className="p-2.5 bg-red-600/10 border border-red-500/20 rounded-xl text-red-500">
                  <Zap className="w-5 h-5 text-red-500" />
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold tracking-widest text-red-500 uppercase">
                    MISTURA COMERCIAL B4D
                  </span>
                  <h3 className="text-lg font-display font-extrabold text-white">
                    EMPRESA ESTRATÉGICA
                  </h3>
                </div>
              </div>

              {/* Bullet list of strategics */}
              <ul className="space-y-4">
                {[
                  { text: 'Processo Gera', desc: 'Sistemas automáticos geradores de novos clientes qualificando ativamente contatos.' },
                  { text: 'Constrói autoridade', desc: 'Atuação posicionada como referência incontestável de alto ticket na sua área.' },
                  { text: 'Atrai oportunidades', desc: 'Captura compradores com cartões na mão no momento exato em que buscam por você.' },
                  { text: 'Lidera seu mercado', desc: 'Toma as rédeas das buscas regionais do Google na Baixada Santista.' },
                  { text: 'Cresce com previsibilidade', desc: 'Metas baseadas em taxa de conversão, CAC sob controle e escala programada.' }
                ].map((item, index) => (
                  <li key={index} className="flex gap-4.5 items-start">
                    <CheckCircle2 className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                    <div className="space-y-0.5">
                      <p className="text-sm font-display font-bold text-white uppercase tracking-wider">{item.text}</p>
                      <p className="text-xs text-neutral-400 font-sans leading-relaxed">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-neutral-900 text-xs font-mono text-red-550 flex justify-between items-center">
              <span className="text-red-500 font-bold">✓ Padrão Corporativo B4D</span>
              <span className="text-neutral-500 font-normal">Escala: Controlada</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

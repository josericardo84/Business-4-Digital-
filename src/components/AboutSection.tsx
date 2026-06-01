/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Target, Linkedin, Award, Compass, ShieldCheck, Mail, ArrowUpRight, Sparkles } from 'lucide-react';
import FounderPortrait from './FounderPortrait';

export default function AboutSection() {
  return (
    <section id="sobre" className="py-24 bg-neutral-950 border-t border-neutral-900/60 relative overflow-hidden select-none">
      
      {/* Background visual accents */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-red-800/5 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        
        {/* About Business 4 Digital Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          
          {/* Narrative LHS */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <span className="text-xs font-mono font-bold uppercase tracking-[0.25em] text-red-500">
                QUEM SOMOS • FUNDADA EM 2019
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-medium text-white tracking-tight leading-tight">
                Sobre a Business 4 Digital
              </h2>
            </div>

            <div className="space-y-4 text-neutral-400 text-sm sm:text-base leading-relaxed font-sans max-w-3xl">
              <p>
                A <span className="text-white font-semibold">Business 4 Digital</span> nasceu para ajudar empresas a parar de depender da sorte para conquistar clientes.
              </p>
              <p>
                Desde 2019 desenvolvemos estratégias que unem posicionamento, marketing, vendas e tecnologia para criar crescimento sustentável.
              </p>
              <p className="text-white font-bold font-display uppercase tracking-wide text-xs bg-red-600/10 border-l-2 border-red-650 px-3 py-1.5 inline-block">
                Não vendemos apenas marketing. Construímos sistemas de aquisição de clientes.
              </p>
            </div>
          </div>

          {/* Technical Info Box RHS */}
          <div className="lg:col-span-5 bg-neutral-900 border border-neutral-800 rounded-2xl p-6 sm:p-8 space-y-4 relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-24 h-24 bg-red-500/5 rounded-full blur-xl"></div>
            
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-ping"></span>
              <span className="text-[10px] font-mono tracking-widest text-neutral-400 font-bold uppercase">
                ESTRUTURA DE CONSULTORIA
              </span>
            </div>
            
            <h3 className="text-lg font-display font-bold text-white uppercase tracking-wider">
              Crescimento de Alto Padrão
            </h3>
            
            <p className="text-xs text-neutral-400 font-sans leading-relaxed">
              Diferente de agências tradicionais saturadas que vendem apenas publicações vazias em redes sociais, operamos como parceiros comerciais no desenho integral de canais integrados de venda que geram escala contínua de faturamento.
            </p>
          </div>

        </div>

        {/* Separator line */}
        <div className="w-full h-[1px] bg-neutral-900/80 mb-20"></div>

        {/* About Founder Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Founder Executive image block with premium backlighting matching user\\'s upload */}
          <div className="lg:col-span-5">
            <FounderPortrait />
          </div>

          {/* Founder Biography (RHS) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-mono font-bold uppercase tracking-[0.25em] text-red-500">
                SOBRE O FUNDADOR
              </span>
              <h3 className="text-3xl sm:text-4xl font-display font-medium text-white tracking-tight">
                José Ricardo Santana
              </h3>
              <p className="text-xs font-mono text-red-500/90 font-bold uppercase tracking-widest">
                Especialista em Marketing Estratégico e Crescimento Empresarial.
              </p>
            </div>

            <div className="space-y-4 text-neutral-400 text-sm sm:text-base leading-relaxed font-sans">
              <p className="italic">
                "Professor, consultor e estrategista focado em transformar negócios locais em operações mais previsíveis, lucrativas e escaláveis."
              </p>
              <p className="text-neutral-400 text-xs sm:text-sm">
                Atua na Baixada Santista liderando processos de remodelagem comercial e ativação de inteligência de tráfego pago para empresas sérias que enxergam a aquisição de clientes como uma ciência matemática, não como um palpite.
              </p>
            </div>

            {/* LinkedIn Connection Trigger */}
            <div className="pt-4 flex items-center gap-1.5 text-xs font-mono">
              <span className="text-neutral-500">CREDENCIAL EXECUTIVA VERIFICADA:</span>
              <a 
                href="#sobre"
                onClick={(e) => {
                  e.preventDefault();
                  const btn = document.getElementById('hero-main-cta-btn');
                  if (btn) btn.click();
                }}
                className="flex items-center gap-1 text-red-550 hover:text-red-500 font-bold hover:underline"
              >
                Falar com José Ricardo
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

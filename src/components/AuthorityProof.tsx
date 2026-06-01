/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Target, Users, Magnet, TrendingUp, Cpu, Workflow, BarChart3, CheckSquare, Sparkles } from 'lucide-react';

export default function AuthorityProof() {
  const cards = [
    {
      title: 'Posicionamento Estratégico',
      desc: 'Saia da guerra de preços. Construímos propostas de valor únicas e irrejeitáveis que diferenciam seu negócio da concorrência comum.',
      icon: Target,
    },
    {
      title: 'Marketing Digital',
      desc: 'Mais do que posts. Desenvolvemos funis integrados de marketing digital alinhados às diretivas e objetivos financeiros da sua empresa.',
      icon: Users,
    },
    {
      title: 'Captação de Clientes',
      desc: 'Acelere o fluxo de entrada de novas oportunidades corporativas de alto ticket de forma previsível e contínua.',
      icon: Magnet,
    },
    {
      title: 'Tráfego Pago',
      desc: 'Gestão cirúrgica de anúncios no Google Ads e Meta Ads buscando o público de alta renda qualificado na Baixada Santista.',
      icon: TrendingUp,
    },
    {
      title: 'Inteligência Artificial',
      desc: 'Implementamos IA para agilizar o tempo de resposta do comercial, analisar dados corporativos e otimizar campanhas locais.',
      icon: Cpu,
    },
    {
      title: 'Processos Comerciais',
      desc: 'De nada adianta marketing sem conversão. Entregamos scripts ágeis de fechamento de vendas pelo WhatsApp e qualificação de leads.',
      icon: Workflow,
    },
    {
      title: 'Crescimento Empresarial',
      desc: 'Unimos todos os pilares (marca, tráfego, vendas e tecnologia) em um ecossistema com foco 100% faturamento estruturado.',
      icon: BarChart3,
    },
  ];

  return (
    <section id="autoridade" className="py-24 bg-black border-t border-neutral-900/60 relative overflow-hidden select-none">
      
      {/* Decorative premium matrix circles glowing in the corner */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-red-650/5 rounded-full blur-[110px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-red-950/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title Block */}
        <div className="max-w-3xl mb-16 space-y-4">
          <div className="inline-flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-red-500 animate-pulse" />
            <span className="text-xs font-mono font-bold uppercase tracking-[0.25em] text-red-500">
              Pilares de Engenharia de Venda
            </span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-medium text-white tracking-tight">
            Desde 2019 ajudando empresas a crescer.
          </h2>
          
          <p className="text-neutral-400 font-sans text-sm sm:text-base leading-relaxed">
            Nossa consultoria de crescimento não entrega apenas tráfego pago ou social media. Nós redefinimos a sua estrutura comercial e seu posicionamento de nicho para converter mais leads em faturamento real.
          </p>
        </div>

        {/* 7 Cards Grid Layout using Rule of Thirds layout and modern Bento style */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {cards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <div
                key={idx}
                className="bg-neutral-950 border border-neutral-900 hover:border-red-600/30 rounded-2xl p-6 transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
              >
                {/* Micro accent block */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-red-600/[0.02] group-hover:bg-red-600/[0.05] rounded-bl-full transition-colors duration-300"></div>

                <div className="space-y-4">
                  {/* Icon wrap with solid and subtle red highlight */}
                  <div className="w-10 h-10 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center justify-center group-hover:border-red-500/50 transition-colors">
                    <Icon className="w-5 h-5 text-red-500" />
                  </div>

                  <div className="space-y-2">
                    {/* Checkmark alongside professional title */}
                    <div className="flex items-center gap-1.5">
                      <CheckSquare className="w-4 h-4 text-red-500 shrink-0" />
                      <h3 className="text-sm font-display font-bold text-white uppercase tracking-wider group-hover:text-red-500 transition-colors">
                        {card.title}
                      </h3>
                    </div>
                    <p className="text-xs text-neutral-400 font-sans leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-3 border-t border-neutral-900/80 flex items-center justify-between text-[10px] font-mono text-neutral-500">
                  <span>METODOLOGIA ATIVA B4D</span>
                  <span className="text-red-500/80 font-bold">ATIVA ✓</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

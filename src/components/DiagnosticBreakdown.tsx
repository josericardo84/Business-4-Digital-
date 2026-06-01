/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Check, ClipboardList, ArrowUpRight, Sparkles } from 'lucide-react';

interface DiagnosticBreakdownProps {
  onOpenDiagnostic: () => void;
}

export default function DiagnosticBreakdown({ onOpenDiagnostic }: DiagnosticBreakdownProps) {
  const evaluateItems = [
    {
      title: 'Instagram',
      desc: 'Análise completa de autoridade visual, bio, clareza da proposta de valor e se o perfil atua como um canal premium de atração, e não apenas posts vazios.',
    },
    {
      title: 'Google Meu Negócio',
      desc: 'Validação de ficha local, avaliações, ranqueamento no Google Maps na Baixada Santista e técnicas de SEO Local para captura ativa de leads quentes.',
    },
    {
      title: 'Site',
      desc: 'Mapeamento de velocidade técnica móvel, copywriting persuasivo, adaptabilidade para celular e presença de elementos modernos de conversão rápida.',
    },
    {
      title: 'Concorrência',
      desc: 'Mapeamento tático do posicionamento dos seus principais concorrentes na região para encontrar lacunas comerciais de destaque e diferenciais.',
    },
    {
      title: 'Posicionamento',
      desc: 'Verificação da clareza da sua comunicação. Nós avaliamos se sua empresa é vista como referência de alta autoridade ou apenas mais uma opção barata.',
    },
    {
      title: 'Jornada do Cliente',
      desc: 'Auditoria do trajeto que o seu potencial cliente faz desde o primeiro clique no anúncio até o contato direto de agendamento na recepção.',
    },
    {
      title: 'Processo Comercial',
      desc: 'Mapeamento do tempo de resposta (SLA) para retorno de leads e eficácia comercial do seu time ao receber os contatos interessados.',
    },
    {
      title: 'Conversão',
      desc: 'Otimização matemática das suas taxas de conversão atuais de ponta a ponta (visita no site, lead gerado, orçamento, venda concluída).',
    },
    {
      title: 'Inteligência Artificial',
      desc: 'Mapeamento de viabilidade técnica para introduzir novos assistentes inteligentes e automatizações ágeis nas suas conversas comerciais e triagens.',
    },
    {
      title: 'Aquisição de Clientes',
      desc: 'Análise de métricas de CAC (Custo de Aquisição) e LTV, desenhando o custo máximo por lead que o seu faturamento suporta para escalar com lucro.',
    },
  ];

  return (
    <section id="diagnostico" className="py-24 bg-black border-t border-neutral-900/60 relative overflow-hidden select-none">
      
      {/* Visual background lights or vertical line cues */}
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-red-850/[0.03] rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        
        {/* Intro Grid Title Block with Rule of Thirds spacing */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2">
              <ClipboardList className="w-4 h-4 text-red-500 animate-pulse" />
              <span className="text-xs font-mono font-bold uppercase tracking-[0.25em] text-red-500">
                Auditoria Comercial Confidencial de B4D
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-medium text-white tracking-tight leading-tight">
              O que avaliamos no Diagnóstico Estratégico
            </h2>
            <p className="text-neutral-400 font-sans text-sm sm:text-base leading-relaxed max-w-3xl">
              Nossa consultoria realiza uma varredura completa nas engrenagens fundamentais do seu negócio. Não entregamos relatórios genéricos automatizados; fazemos uma análise precisa e consultiva sobre estes 10 pilares estratégicos.
            </p>
          </div>

          <div className="lg:col-span-4 lg:text-right">
            <button
              onClick={onOpenDiagnostic}
              id="diagnostico-header-btn animate-pulse"
              className="w-full lg:w-auto px-8 py-4.5 bg-red-650 hover:bg-red-700 text-white font-display font-bold text-xs uppercase tracking-widest rounded-xl transition-all duration-300 shadow-xl shadow-red-950/20 inline-flex items-center justify-center gap-2.5 cursor-pointer"
            >
              <span>Agendar Minha Auditoria</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 10 Items Bento Grid layout with responsive touch spacing */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {evaluateItems.map((item, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-neutral-950 border border-neutral-900 hover:border-red-650/30 transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
            >
              {/* Corner accent subtle vector */}
              <div className="absolute top-0 right-0 w-16 h-16 bg-red-650/[0.01] rounded-bl-full"></div>
              
              <div className="space-y-4">
                {/* Check icon wrapped professionally */}
                <div className="w-8 h-8 rounded-lg bg-red-950/30 text-red-500 flex items-center justify-center border border-red-500/10 group-hover:bg-red-650 group-hover:text-white transition-colors duration-300">
                  <Check className="w-4 h-4" />
                </div>

                <div className="space-y-1.5">
                  <h3 className="text-sm font-display font-bold text-white group-hover:text-red-500 transition-colors uppercase tracking-wider">
                    {item.title}
                  </h3>
                  <p className="text-xs text-neutral-400 font-sans leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>

              {/* Status bullet inside margins */}
              <div className="mt-6 pt-3 border-t border-neutral-900/60 text-[9px] font-mono text-neutral-500 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
                <span>AUDITÁVEL</span>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Bottom Disclaimer */}
        <div className="mt-12 text-center text-xs font-mono text-neutral-500">
          * Todas as informações sobre a sua operação comercial e faturamento de Baixada Santista são tratadas sob acordos rígidos de confidencialidade da LGPD.
        </div>

      </div>
    </section>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, ClipboardCheck, AlignCenter, Eye, Target, Sparkles, Check } from 'lucide-react';

interface MethodStep {
  number: string;
  title: string;
  shortDesc: string;
  detail: string;
  deliverables: string[];
}

export default function Methodology() {
  const [activeStep, setActiveStep] = useState(0);

  const steps: MethodStep[] = [
    {
      number: "01",
      title: "Diagnóstico",
      shortDesc: "Identificamos gargalos.",
      detail: "Antes de propor qualquer investimento em anúncios, nós abrimos a caixa preta do seu negócio local. Auditamos suas campanhas anteriores, analisamos o comportamento da concorrência na Baixada Santista e identificamos exatamente onde seu processo comercial está perdendo dinheiro.",
      deliverables: ["Mapeamento de vazamento de leads", "Custo de Aquisição de Clientes (CAC) real", "Identificação de pontos cegos de marketing"]
    },
    {
      number: "02",
      title: "Posicionamento",
      shortDesc: "Definimos diferenciais.",
      detail: "Se a sua marca ou clínica parecer idêntica aos concorrentes, você só vai atrair clientes focados no menor preço e que buscam descontos. Desenhamos a sua Proposta Única de Valor para posicionar seu nome como referência premium regional.",
      deliverables: ["Análise comparativa de concorrência direta", "Bio de Instagram e copy institucional premium", "Identidade de luxo perceptível de marca"]
    },
    {
      number: "03",
      title: "Aquisição",
      shortDesc: "Estruturamos geração de oportunidades.",
      detail: "Desenvolvemos canais de atração de alta relevância com tráfego pago cirúrgico no Google Ads (para quem já busca seu serviço na Baixada) e Meta Ads (para captar o maior potencial financeiro da sua cidade).",
      deliverables: ["Campanhas integradas com anúncios assertivos", "Segmentação cirúrgica por bairros e renda local", "Filtros rígidos contra leads desqualificados"]
    },
    {
      number: "04",
      title: "Conversão",
      shortDesc: "Melhoramos o processo comercial.",
      detail: "Engenharia de marketing gera o contato, mas o seu comercial é quem dita o faturamento. Entregamos scripts de atendimento acelerados e estratégias de WhatsApp para que seu atendimento converta contatos em consultas e vendas com agilidade.",
      deliverables: ["Scripts de agendamento e conversão de WhatsApp", "Treinamento tático e otimização de resposta (SLA)", "Técnicas consolidadas de contorno de objeções de preço"]
    },
    {
      number: "05",
      title: "Escala",
      shortDesc: "Criamos crescimento previsível.",
      detail: "Com o seu funil de atração estabilizado e recepção comercial convertendo as oportunidades, ajustamos as otimizações diariamente. Ampliamos o tráfego com controle estrito sobre o custo por lead para escalar seu faturamento de forma sustentável.",
      deliverables: ["Monitoramento analítico diário de ROI", "Relatórios semanais descomplicados de resultados", "Crescimento contínuo e previsível fundamentado em dados"]
    }
  ];

  return (
    <section id="metodo" className="py-24 bg-neutral-950 border-t border-neutral-900/60 relative overflow-hidden select-none">
      
      {/* Background visual red glow highlight */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-red-800/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        
        {/* Title Group */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-mono font-bold uppercase tracking-[0.25em] text-red-500 bg-red-500/10 px-3.5 py-1 rounded-full border border-red-500/20">
            A ARQUITETURA DE CRESCIMENTO PREVISÍVEL
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-medium text-white tracking-tight leading-tight">
            O Método Business 4 Digital
          </h2>
          <p className="text-neutral-400 font-sans text-sm sm:text-base leading-relaxed">
            Não apostamos na sorte. Implementamos um processo racional estruturado em fases de alta performance corporativa para sua empresa crescer.
          </p>
        </div>

        {/* Timeline selector grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Step buttons LHS */}
          <div className="lg:col-span-5 space-y-3">
            {steps.map((step, idx) => {
              const isSelected = idx === activeStep;
              return (
                <button
                  key={idx}
                  onClick={() => setActiveStep(idx)}
                  className={`w-full text-left p-4 rounded-xl border transition-all flex items-center justify-between text-sm cursor-pointer group ${
                    isSelected
                      ? 'bg-neutral-910 border-red-500/60 text-white shadow-xl shadow-red-950/10'
                      : 'bg-neutral-900/10 border-neutral-900 text-neutral-400 hover:border-neutral-800 hover:text-neutral-200'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded transition-all ${
                      isSelected ? 'bg-red-650 text-white' : 'bg-neutral-900 text-neutral-500 group-hover:text-neutral-300'
                    }`}>
                      {step.number}
                    </span>
                    <div className="space-y-0.5">
                      <p className="font-display font-bold text-sm text-white group-hover:text-red-500 transition-colors uppercase tracking-wide">{step.title}</p>
                      <p className="text-xs text-neutral-500 font-sans group-hover:text-neutral-400 transition-colors">
                        {step.shortDesc}
                      </p>
                    </div>
                  </div>
                  <motion.div
                    animate={{ x: isSelected ? 4 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ChevronRight className={`w-4 h-4 ${isSelected ? 'text-red-550' : 'text-neutral-700'}`} />
                  </motion.div>
                </button>
              );
            })}
          </div>

          {/* Interactive timeline details RHS */}
          <div className="lg:col-span-7 bg-neutral-900/60 border border-neutral-900/80 rounded-2xl p-6 sm:p-8 min-h-[380px] flex flex-col justify-between relative overflow-hidden backdrop-blur-sm">
            <div className="absolute top-0 right-0 w-44 h-44 bg-gradient-to-br from-red-500/5 to-transparent rounded-full blur-3xl"></div>
            
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="space-y-6"
              >
                {/* Stage Header */}
                <div className="flex items-start justify-between border-b border-neutral-900 pb-4">
                  <div>
                    <span className="text-[10px] font-mono tracking-widest text-red-500 font-bold uppercase">
                      FASE {steps[activeStep].number} • ENGENHARIA DE VENDAS B4D
                    </span>
                    <h3 className="mt-1 text-2xl font-display font-extrabold text-white">
                      {steps[activeStep].title}
                    </h3>
                  </div>
                  <div className="text-4xl font-mono font-semibold text-neutral-800 select-none">
                    {steps[activeStep].number}
                  </div>
                </div>

                {/* Core description */}
                <p className="text-xs sm:text-sm text-neutral-300 font-sans leading-relaxed">
                  {steps[activeStep].detail}
                </p>

                {/* Key deliverables lists */}
                <div className="space-y-3 pt-4">
                  <h4 className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 font-bold">
                    Entregáveis estratégicos garantidos:
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {steps[activeStep].deliverables.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-neutral-350 font-sans">
                        <span className="w-4 h-4 rounded-full bg-red-950/40 text-red-550 border border-red-500/10 flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-2.5 h-2.5" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}

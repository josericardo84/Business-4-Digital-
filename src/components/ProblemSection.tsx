/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ShieldAlert, AlertTriangle, TrendingDown, RefreshCcw, Landmark, Sparkles, XCircle } from 'lucide-react';

export default function ProblemSection() {
  const causes = [
    {
      number: "01",
      title: "Invisibilidade",
      desc: "Sua empresa é boa. Mas poucas pessoas sabem disso.",
      longDesc: "Quem pesquisa por seus serviços no Google ou no Instagram na Baixada Santista acaba caindo nos canais dos seus concorrentes. Sem relevância local ativa, o seu negócio permanece invisível."
    },
    {
      number: "02",
      title: "Dependência",
      desc: "Seu crescimento depende de indicação.",
      longDesc: "Depender do boca a boca de clientes anteriores é operar sob extremo risco financeiro. Se as indicações diminuírem em um mês, o seu faturamento despenca sem qualquer controle prévio."
    },
    {
      number: "03",
      title: "Improvisação",
      desc: "Você investe sem saber exatamente qual retorno está recebendo.",
      longDesc: "Despejar dinheiro em agências comuns ou impulsionar posts sem rastreamento de conversão é amadorismo. Você queima verba sem saber qual canal está gerando lucro real."
    },
    {
      number: "04",
      title: "Estagnação",
      desc: "A empresa trabalha mais. Mas não cresce na mesma velocidade.",
      longDesc: "Sua equipe atende mais pessoas, a operação consome o seu dia e os custos sobem. Porém, o lucro final permanece estagnado porque falta um posicionamento focado em alto ticket."
    }
  ];

  return (
    <section id="problema" className="py-24 bg-black border-t border-neutral-900/60 relative overflow-hidden select-none">
      
      {/* Decorative vertical divider laser lines at background bounds */}
      <div className="absolute top-0 bottom-0 left-10 w-[1px] bg-gradient-to-b from-transparent via-neutral-900 to-transparent pointer-events-none"></div>
      <div className="absolute top-0 bottom-0 right-10 w-[1px] bg-gradient-to-b from-transparent via-neutral-900 to-transparent pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        
        {/* Header Block with requested copies */}
        <div className="max-w-3xl mb-16 space-y-4">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-red-650 animate-pulse"></span>
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-red-500">
              Gargalos de Maturidade Empresarial
            </span>
          </div>
          
          {/* Exact request title */}
          <h2 className="text-3xl sm:text-4xl font-display font-medium text-white tracking-tight leading-tight">
            O problema não é falta de marketing.
          </h2>
          
          {/* Exact request subtitle */}
          <p className="text-base sm:text-lg text-neutral-400 font-sans leading-relaxed">
            Muitas empresas investem em anúncios, redes sociais e ferramentas sem entender o que realmente está travando o crescimento.
          </p>
        </div>

        {/* Leaky Bucket Grid vs Reality Scorecard */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Visual Leak Scorecard representing a multimillion consultancy dashboard element */}
          <div className="lg:col-span-5 bg-neutral-950 border border-neutral-900 rounded-2xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-red-700/5 rounded-full blur-2xl"></div>

            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-red-550/10 rounded-xl text-red-500 border border-red-550/20">
                  <TrendingDown className="w-5 h-5 text-red-500" />
                </div>
                <div>
                  <h3 className="text-xs font-mono uppercase tracking-wider text-neutral-300 font-bold">
                    O Sintoma do Balde Furado
                  </h3>
                  <p className="text-[10px] text-neutral-500 font-mono">Desperdício comercial invisível</p>
                </div>
              </div>

              {/* Simulated diagnostic metrics */}
              <div className="space-y-4">
                <div className="p-4 bg-neutral-900/50 rounded-xl border border-neutral-805 space-y-2">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-neutral-400">Verba em Anúncios Comuns</span>
                    <span className="text-red-550 font-bold">R$ 4.000 /mês</span>
                  </div>
                  <div className="h-1.5 w-full bg-neutral-800 rounded-full overflow-hidden">
                    <div className="h-full bg-neutral-650 w-full animate-pulse"></div>
                  </div>
                </div>

                <div className="p-4 bg-neutral-900/50 rounded-xl border border-neutral-850 space-y-2">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-neutral-400">Leads Recebidos (WhatsApp)</span>
                    <span className="text-yellow-500 font-bold">150 Contatos</span>
                  </div>
                  <div className="h-1.5 w-full bg-neutral-800 rounded-full overflow-hidden">
                    <div className="h-full bg-yellow-500/70 w-3/4"></div>
                  </div>
                </div>

                <div className="p-4 bg-red-950/20 rounded-xl border border-red-900/20 space-y-2">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-red-400 font-bold">Gargalo Comercial (Lentidão)</span>
                    <span className="text-red-500 font-mono font-bold">94% Desperdício</span>
                  </div>
                  <div className="h-1.5 w-full bg-red-950 rounded-full overflow-hidden">
                    <div className="h-full bg-red-650 w-[94%]"></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-neutral-900 text-[10px] font-mono text-neutral-500 leading-relaxed">
              * Auditorias da B4D na Baixada Santista revelam que a maioria esmagadora dos contatos perde o interesse devido à lentidão extrema de atendimento de WhatsApp empresarial.
            </div>
          </div>

          {/* Right Column: All 4 requested causes */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {causes.map((cause, idx) => (
              <div 
                key={idx}
                className="p-5 bg-neutral-950 border border-neutral-900 hover:border-red-650/30 transition-all duration-300 rounded-2xl flex flex-col justify-between group relative overflow-hidden"
              >
                {/* Visual accent blocks */}
                <div className="absolute top-0 right-0 w-16 h-16 bg-red-650/[0.01] rounded-bl-full"></div>

                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-mono font-bold text-red-500 group-hover:text-red-400 transition-colors">
                      {cause.number}
                    </span>
                    <h3 className="text-sm font-display font-bold text-white uppercase tracking-wider group-hover:text-red-500 transition-colors">
                      {cause.title}
                    </h3>
                  </div>
                  
                  {/* Exact requested text brief */}
                  <p className="text-xs font-display font-extrabold text-neutral-300">
                    {cause.desc}
                  </p>
                  
                  <p className="text-[11px] text-neutral-400 font-sans leading-relaxed">
                    {cause.longDesc}
                  </p>
                </div>

                <div className="mt-6 pt-3 border-t border-neutral-900/60 text-[9px] font-mono text-neutral-600 uppercase">
                  Gargalo Identificado
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}

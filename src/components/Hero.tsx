/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ShieldAlert, ArrowUpRight, Check, MapPin, Sparkles, TrendingUp, Users, Target, Activity } from 'lucide-react';

interface HeroProps {
  onOpenDiagnostic: () => void;
}

export default function Hero({ onOpenDiagnostic }: HeroProps) {
  // Simulate active leads for interactive, premium dashboard realism
  const [activeLeadIndex, setActiveLeadIndex] = useState(0);
  const liveLeads = [
    { city: 'Santos', segment: 'Clínica Odontológica', val: 'Tratamento de R$ 12k Agendado', time: 'Agora mesmo' },
    { city: 'Guarujá', segment: 'Energia Solar', val: 'Sistemas de R$ 45k Qualificado', time: 'Há 3 min' },
    { city: 'Praia Grande', segment: 'Imobiliária Alto Padrão', val: 'Cobertura Vista Mar Visita', time: 'Há 5 min' },
    { city: 'São Vicente', segment: 'Escritório de Advocacia', val: 'Contrato Tributário Fechado', time: 'Há 12 min' }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveLeadIndex((prev) => (prev + 1) % liveLeads.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden bg-gradient-to-b from-neutral-950 via-neutral-950 to-black select-none">
      
      {/* Visual Premium Backdrops: laser line & grid patterns */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px]"></div>
      </div>
      
      {/* Red ambient radial lights */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-red-600/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-10 right-1/4 w-[350px] h-[350px] bg-red-700/5 rounded-full blur-[90px] pointer-events-none"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Core Persuasion Text and CTA */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Dynamic Regional Trust Tag */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-900/95 border border-neutral-800/80 mb-2 shadow-inner"
            >
              <MapPin className="w-4 h-4 text-red-500 animate-pulse" />
              <span className="text-[10px] sm:text-xs font-mono font-bold text-neutral-300 uppercase tracking-widest leading-none">
                Foco Regional: Baixada Santista <span className="text-neutral-500 font-normal">| Santos • Guarujá • Praia Grande • São Vicente</span>
              </span>
            </motion.div>

            {/* Exact Core Headline requested */}
            <div className="relative max-w-3xl">
              <motion.h1
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-4.5xl sm:text-5xl md:text-6xl font-display font-medium tracking-tight text-white leading-[1.1]"
              >
                Sua empresa não precisa de <span className="text-neutral-500 line-through decoration-red-600/80 decoration-3">mais marketing</span>.
                <br />
                Precisa de uma <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-white font-extrabold relative">
                  forma previsível
                </span> de conquistar clientes.
              </motion.h1>
            </div>

            {/* Exact Subheadline requested */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="max-w-2xl text-base sm:text-lg text-neutral-400 font-sans leading-relaxed"
            >
              Ajudamos empresas a transformar posicionamento, marketing e processos comerciais em crescimento previsível.
            </motion.p>

            {/* CTA Elements */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-col sm:flex-row items-center gap-4 pt-2"
            >
              <button
                onClick={onOpenDiagnostic}
                id="hero-main-cta-btn"
                className="w-full sm:w-auto px-8 py-4.5 bg-red-600 hover:bg-red-700 text-white font-display font-bold text-xs uppercase tracking-widest rounded-xl transition-all duration-300 transform hover:-translate-y-0.5 shadow-xl shadow-red-950/40 flex items-center justify-center gap-3 cursor-pointer"
              >
                <span>Solicitar Diagnóstico Estratégico</span>
                <ArrowUpRight className="w-4 h-4 text-red-100" />
              </button>
              
              <a
                href="#segmentos"
                className="w-full sm:w-auto px-8 py-4.5 bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 hover:border-neutral-700 text-neutral-300 hover:text-white font-display font-medium text-xs uppercase tracking-widest rounded-xl transition-all duration-300 flex items-center justify-center gap-2"
              >
                Ver Segmentos Atendidos
              </a>
            </motion.div>

            {/* Value Prop Bullet Indicators */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="grid grid-cols-2 gap-4 max-w-xl pt-6 border-t border-neutral-900/80"
            >
              {[
                { label: 'Tráfego Pago', desc: 'Previsibilidade de Leads' },
                { label: 'Posicionamento Premium', desc: 'Alto Valor Percebido' },
                { label: 'Processo Comercial', desc: 'Taxas de Conversão Altas' },
                { label: 'Funis de Conversão', desc: 'Escala Mensurável' },
              ].map((item, i) => (
                <div key={i} className="text-left space-y-1 px-3 py-1.5 border-l-2 border-red-600/60 bg-neutral-950/20 rounded-r-lg">
                  <span className="flex items-center gap-1 text-xs font-mono font-bold text-red-500 uppercase tracking-widest">
                    <Check className="w-3 h-3 shrink-0" />
                    {item.label}
                  </span>
                  <p className="text-xs text-neutral-400 font-sans">{item.desc}</p>
                </div>
              ))}
            </motion.div>

          </div>

          {/* Right Column: Premium High-Tech Simulated Growth Dashboard UI (Fulfills visual mockup requirement) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="lg:col-span-5 relative w-full"
          >
            {/* Ambient glows behind the dashboard */}
            <div className="absolute -inset-1.5 bg-gradient-to-r from-red-600 to-red-900 rounded-2xl opacity-10 blur-xl"></div>
            
            <div className="relative bg-neutral-950 border border-neutral-900 rounded-2xl p-5 sm:p-6 shadow-2xl space-y-5 overflow-hidden">
              
              {/* Dashboard Top Header */}
              <div className="flex items-center justify-between border-b border-neutral-900 pb-3.5">
                <div className="flex items-center gap-2.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-600 animate-pulse"></div>
                  <span className="text-[10px] font-mono tracking-widest font-bold text-neutral-400 uppercase">
                    B4D ENGINE • LIVE ACQUISITION
                  </span>
                </div>
                <span className="text-[9px] font-mono text-neutral-500 bg-neutral-900 px-2 py-0.5 rounded">
                  SLA 100% REGIONAL
                </span>
              </div>

              {/* Major Growth Metrics Stats Grid */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-neutral-900/60 border border-neutral-900 p-3 rounded-xl space-y-1">
                  <p className="text-[9px] font-mono text-neutral-500 uppercase">LEADS QUALIFICADOS</p>
                  <p className="text-xl font-mono font-bold text-white flex items-baseline gap-1.5">
                    1.428 <span className="text-[10px] font-mono text-red-500 font-bold">+18.4%</span>
                  </p>
                </div>
                
                <div className="bg-neutral-900/60 border border-neutral-900 p-3 rounded-xl space-y-1">
                  <p className="text-[9px] font-mono text-neutral-500 uppercase">AQUISIÇÃO PREVISÍVEL</p>
                  <p className="text-xl font-mono font-bold text-white flex items-baseline gap-1.5">
                    78.4% <span className="text-[10px] font-mono text-red-500 font-bold">ALTA</span>
                  </p>
                </div>
              </div>

              {/* Graphic Performance Mockup Representation */}
              <div className="bg-neutral-900/40 border border-neutral-900 rounded-xl p-4 space-y-3.5">
                <div className="flex justify-between items-center text-[10px] font-mono">
                  <span className="text-neutral-400">Eficiência de Atendimento de WhatsApp</span>
                  <span className="text-red-500 font-bold">SLA: 6.4min (Santos)</span>
                </div>
                
                {/* Visual conversion pipeline bar graph */}
                <div className="space-y-2">
                  <div className="space-y-1">
                    <div className="flex justify-between text-[9px] text-neutral-500">
                      <span>Conversão de Anúncio ({liveLeads[activeLeadIndex].city})</span>
                      <span>{100 - activeLeadIndex * 15}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-neutral-900 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-red-600 to-red-500 rounded-full transition-all duration-700"
                        style={{ width: `${100 - activeLeadIndex * 15}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Live capturing stream simulated list */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <h4 className="text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-400">
                    Últimas Campanhas Integradas
                  </h4>
                  <span className="text-[9px] text-neutral-500 animate-pulse font-mono flex items-center gap-1.5">
                    <Activity className="w-3 h-3 text-red-500 shrink-0" />
                    Monitorando Baixada
                  </span>
                </div>

                <div className="relative pt-1">
                  {liveLeads.map((lead, index) => {
                    const isActive = index === activeLeadIndex;
                    return (
                      <div
                        key={index}
                        className={`p-3 rounded-lg border text-xs flex justify-between items-center transition-all duration-500 absolute w-full ${
                          isActive 
                            ? 'bg-neutral-900 border-red-500/30 text-white relative z-10 translate-y-0 opacity-100 scale-100'
                            : 'bg-neutral-950 border-transparent text-neutral-500 pointer-events-none opacity-0 scale-95'
                        }`}
                      >
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-1.5">
                            <span className="text-[9px] font-mono bg-red-600/10 text-red-500 px-1 py-0.1 rounded uppercase font-bold">
                              {lead.segment}
                            </span>
                            <span className="text-neutral-400 text-[10px] font-sans font-medium flex items-center gap-0.5">
                              <MapPin className="w-2.5 h-2.5 text-neutral-500" />
                              {lead.city}
                            </span>
                          </div>
                          <p className="text-xs font-mono text-neutral-200">{lead.val}</p>
                        </div>
                        <span className="text-[9px] font-mono text-neutral-500">{lead.time}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Disclaimer guarantee */}
              <div className="pt-2 flex items-center gap-2 text-[9px] font-mono text-neutral-500 border-t border-neutral-900">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
                <span>Proposta Única de Excelência Comercial de B4D</span>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ChevronDown, HelpCircle, ArrowRight, Sparkles } from 'lucide-react';
import { FAQItem } from '../types';

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>('faq-1');

  const faqs: FAQItem[] = [
    {
      id: 'faq-1',
      question: 'Minha empresa precisa investir em anúncios?',
      answer: 'Sim, se você quer previsibilidade e velocidade de crescimento. Anúncios no Google Ads e Meta Ads são a forma mais rápida de colocar a sua empresa onde os clientes qualificados estão olhando. Se você depender apenas de postagens orgânicas ou de indicações, seu faturamento ficará à mercê do acaso. Nós estruturamos e gerenciamos essas campanhas para garantir que cada centavo investido retorne em leads qualificados conversando no seu comercial.'
    },
    {
      id: 'faq-2',
      question: 'O diagnóstico é gratuito?',
      answer: 'Sim, o Diagnóstico Estratégico inicial é 100% gratuito. Nós analisamos a sua presença digital (Instagram, Google Meu Negócio, posições de busca na Baixada, site) e seu modelo comercial sem qualquer custo ou compromisso. Fazemos isso para demonstrar na prática a nossa competência estrutural. Ao final, apresentaremos um plano de ação detalhado; você decide se quer implementá-lo sozinho ou contratar a nossa ajuda especializada.'
    },
    {
      id: 'faq-3',
      question: 'Vocês trabalham apenas na Baixada Santista?',
      answer: 'Nosso foco principal regional presencial de atendimento e inteligência tática está centralizado em Santos, Guarujá, Praia Grande e São Vicente (Baixada Santista), onde conhecemos intimamente a dinâmica dos bairros, custos por clique e o comportamento dos consumidores de alta renda. No entanto, por operarmos com tecnologia e canais de tráfego digitais de ponta, podemos atender e escalar negócios em todo o estado de São Paulo.'
    },
    {
      id: 'faq-4',
      question: 'Quanto tempo leva para gerar resultados?',
      answer: 'Os primeiros leads qualificados costumam começar a chegar em seu WhatsApp em menos de 48 horas após a ativação operacional das campanhas integradas (o setup e aprovação estratégica levam em média de 10 a 14 dias). A consolidação do canal de aquisição e a previsibilidade de vendas são alcançadas nos primeiros 60 a 90 dias de acompanhamento diário.'
    },
    {
      id: 'faq-5',
      question: 'Como funciona o processo?',
      answer: 'O processo é dividido em 5 etapas fundamentais: 1. Diagnóstico para encontrar vazamentos de leads e gargalos comerciais; 2. Posicionamento para diferenciar seu negócio e justificar preços mais caros; 3. Aquisição com anúncios cirúrgicos segmentados no Google e Meta; 4. Conversão por meio do treinamento do seu comercial/recepção com nossos scripts de vendas; 5. Escala com monitoramento diário para buscar faturamentos previsíveis e recorrentes.'
    },
    {
      id: 'faq-6',
      question: 'A Business 4 Digital é uma agência?',
      answer: 'Não. Nós somos uma consultoria de crescimento empresarial integrada. Agências de marketing tradicionais geralmente se limitam a criar postagens bonitas ou rodar anúncios soltos sem ligar para o seu caixa ou o seu comercial. Nós trabalhamos de ponta a ponta: estruturamos seu posicionamento de nicho, criamos canais de tráfego, desenvolvemos as landing pages e treinamos pessoalmente a sua equipe ou recepcionista com scripts comerciais de conversão rápida.'
    }
  ];

  const toggleFaq = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-24 bg-black border-t border-neutral-900 relative overflow-hidden select-none">
      
      {/* Background soft red gradients */}
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-red-950/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10 font-sans">
        
        {/* Header Title */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2">
            <HelpCircle className="w-4 h-4 text-red-500 animate-pulse" />
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-neutral-400">
              Perguntas Frequentes • FAQ
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-medium text-white tracking-tight">
            Tire suas dúvidas
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base leading-relaxed">
            Entenda como nossa consultoria de crescimento estrutura canais previsíveis de vendas na Baixada Santista.
          </p>
        </div>

        {/* FAQs Accordion Grid */}
        <div className="space-y-4">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="bg-neutral-950/90 border border-neutral-900 rounded-xl overflow-hidden transition-all duration-300 hover:border-neutral-800"
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full text-left px-5 py-4.5 flex items-center justify-between gap-4 cursor-pointer hover:bg-neutral-900/30 transition-all font-display font-bold text-sm sm:text-base text-white"
                >
                  <span className="leading-snug">{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-red-500 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'transform rotate-180' : ''
                    }`}
                  />
                </button>

                <div
                  className={`transition-all duration-300 ease-in-out overflow-hidden ${
                    isOpen ? 'max-h-[300px] border-t border-neutral-900/60' : 'max-h-0'
                  }`}
                >
                  <p className="px-5 py-4.5 text-xs sm:text-sm text-neutral-400 leading-relaxed bg-neutral-950">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick Help Link */}
        <div className="mt-12 text-center text-xs font-mono text-neutral-500">
          Ainda tem dúvidas sobre o funcionamento de nossa consultoria?{' '}
          <a
            href="#faq"
            onClick={(e) => {
              e.preventDefault();
              const headerBtn = document.getElementById('hero-main-cta-btn');
              if (headerBtn) headerBtn.click();
            }}
            className="text-red-500 font-bold hover:underline"
          >
            Fale diretamente com José Ricardo Santana por aqui →
          </a>
        </div>

      </div>
    </section>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Heart, Sparkles, Home, Landmark, Dumbbell, Sun, Briefcase, Store, ArrowUpRight, CheckCircle2, MapPin } from 'lucide-react';

interface TargetSegment {
  id: string;
  title: string;
  icon: string;
  painPoints: string[];
  solution: string;
  metricLabel: string;
  metricValue: string;
  googleAdsKeywords: string[];
}

interface SegmentsProps {
  onOpenDiagnostic: (segment: string) => void;
}

export default function Segments({ onOpenDiagnostic }: SegmentsProps) {
  const segments: TargetSegment[] = [
    {
      id: 'odontologia',
      title: 'Clínicas Odontológicas',
      icon: 'Heart',
      painPoints: [
        'Campanhas dispersas atraindo leads desqualificados de baixo ticket.',
        'Grande lentidão de resposta e alto índice de faltas em avaliações.'
      ],
      solution: 'Funil premium de posicionamento + assistente comercial configurado para agendamento de implantes, facetas e Invisalign de alto ticket.',
      metricLabel: 'Paciente Qualificado (LTV)',
      metricValue: 'Retorno médio de R$ 8.000+ por caso',
      googleAdsKeywords: ['Implante Dentário', 'Lente de Contato Dental', 'Invisalign Santos']
    },
    {
      id: 'estetica',
      title: 'Clínicas Estéticas',
      icon: 'Sparkles',
      painPoints: [
        'Guerra insustentável de descontos que corrói a sua margem de lucro.',
        'Muitos curiosos apenas buscando orçamentos mínimos por WhatsApp.'
      ],
      solution: 'Marketing focado em rejuvenescimento de luxo e pacotes casados de alta margem, blindando seu ticket médio.',
      metricLabel: 'Novos Procedimentos',
      metricValue: '+45 novos tratamentos premium/mês',
      googleAdsKeywords: ['Harmonização Facial', 'Fios de Sustentação', 'Toxina Botulínica']
    },
    {
      id: 'imobiliarias',
      title: 'Imobiliárias e Corretores',
      icon: 'Home',
      painPoints: [
        'Perda de tempo produtiva com leads sem aprovação prévia de crédito.',
        'Impossibilidade de alcançar compradores de alta renda fora da Baixada.'
      ],
      solution: 'Funis inteligentes de pré-qualificação financeira automática integrados diretamente ao CRM dos corretores.',
      metricLabel: 'Lead de Alto Padrão',
      metricValue: 'Retorno real sobre o custo do lead (< R$ 40)',
      googleAdsKeywords: ['Cobertura Santos Vista Mar', 'Lancamento Praia Grande', 'Imovel Guarujá']
    },
    {
      id: 'advocacia',
      title: 'Escritórios de Advocacia',
      icon: 'Landmark',
      painPoints: [
        'Captação genérica que fere o código ético OAB ou traz causas gratuitas.',
        'Dificuldade de reter contratos corporativos de alto valor.'
      ],
      solution: 'Anúncios institucionais qualificados no Google Ads estritamente alinhados com a ética OAB para capturar casos empresariais, societários ou holdings.',
      metricLabel: 'Conformidade Ética OAB',
      metricValue: '100% de adequação regulamentar',
      googleAdsKeywords: ['Holding Familiar Santos', 'Advogado Tributario', 'Direito Empresarial']
    },
    {
      id: 'academias',
      title: 'Academias & Studios',
      icon: 'Dumbbell',
      painPoints: [
        'Evaporamento de matrículas em 90 dias com alto churn de alunos.',
        'Ociosidade de personal, pilates ou natação em horários comerciais.'
      ],
      solution: 'Campanhas geolocalizadas focadas em atração de planos semestrais ou anuais e venda direta de pacotes de personalização de alta margem.',
      metricLabel: 'Retenção Recorrente (LTV)',
      metricValue: 'Redução real de evasão em até 35%',
      googleAdsKeywords: ['Studio Pilates Santos', 'Personal Trainer', 'Academia Premium']
    },
    {
      id: 'energia-solar',
      title: 'Energia Solar',
      icon: 'Sun',
      painPoints: [
        'Leads residenciais pequenos buscando o menor orçamento de kits.',
        'Saturação de concorrência commoditizada oferecendo proposta idêntica.'
      ],
      solution: 'Funil corporativo (B2B) focado em indústrias, comércios e galpões comerciais que buscam amortizar contas com sistemas acima de R$ 40.000.',
      metricLabel: 'ROI Operacional',
      metricValue: 'Negócios fechados acima de R$ 50k',
      googleAdsKeywords: ['Economia de Energia Empresa', 'Placa Solar Industrial B2B']
    },
    {
      id: 'pequenas-empresas',
      title: 'Pequenas e Médias Empresas',
      icon: 'Briefcase',
      painPoints: [
        'Operação lenta de vendas sem inteligência de dados integrada.',
        'Estrutura descentralizada gastando fortunas e sem retorno previsível.'
      ],
      solution: 'Desenho de canais automatizados, implementação de ferramenta de IA de triagem e acompanhamento detalhado de funil e métricas de conversão.',
      metricLabel: 'Performance e Gestão',
      metricValue: 'Auditoria e ajuste constante de ROI',
      googleAdsKeywords: ['Consultoria Comercial Santos', 'Consultor Business Baixada']
    },
    {
      id: 'negocios-locais',
      title: 'Negócios Locais',
      icon: 'Store',
      painPoints: [
        'Invisibilidade total nas buscas por termos estratégicos no Google.',
        'Dependência mística de indicações boca a boca que mudam todo mês.'
      ],
      solution: 'Otimização cirúrgica de ficha do Google Meu Negócio, campanhas por bairros e estruturação de WhatsApp veloz para dominância regional.',
      metricLabel: 'Tráfego por Geolocalização',
      metricValue: 'Top 3 posições garantidas no Google Maps',
      googleAdsKeywords: ['Servicos Santos', 'Empresas em Guarujá', 'Negocios Praia Grande']
    }
  ];

  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'Heart':
        return <Heart className="w-5 h-5 text-red-500" />;
      case 'Sparkles':
        return <Sparkles className="w-5 h-5 text-red-500" />;
      case 'Home':
        return <Home className="w-5 h-5 text-red-500" />;
      case 'Landmark':
        return <Landmark className="w-5 h-5 text-red-500" />;
      case 'Dumbbell':
        return <Dumbbell className="w-5 h-5 text-red-500" />;
      case 'Sun':
        return <Sun className="w-5 h-5 text-red-500" />;
      case 'Briefcase':
        return <Briefcase className="w-5 h-5 text-red-500" />;
      case 'Store':
        return <Store className="w-5 h-5 text-red-500" />;
      default:
        return <ShieldCheck className="w-5 h-5 text-red-500" />;
    }
  };

  return (
    <section id="segmentos" className="py-24 bg-black border-t border-neutral-900 relative overflow-hidden select-none">
      
      {/* Top radiant background glow */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-red-950/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-mono font-bold uppercase tracking-[0.25em] text-red-500 bg-red-500/10 px-3.5 py-1 rounded-full border border-red-500/20">
            Público-Alvo Selecionado
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-medium text-white tracking-tight leading-tight">
            Especialistas em crescimento para negócios locais
          </h2>
          <p className="text-neutral-400 font-sans text-sm sm:text-base leading-relaxed">
            Não atuamos com fórmulas prontas ou amadoras de redes sociais. Nós desenhamos estratégias sob medida voltadas para a dinâmica e custos reais comerciais destes 8 mercados prioritários.
          </p>
        </div>

        {/* 8 Bento Cards Grid with beautiful micro animation hover presets */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {segments.map((seg) => (
            <div
              key={seg.id}
              className="bg-neutral-950/90 border border-neutral-900 hover:border-red-650/40 rounded-2xl p-5 transition-all duration-300 flex flex-col justify-between group relative overflow-hidden h-full shadow-lg"
            >
              {/* Internal abstract visual gradient */}
              <div className="absolute -top-10 -right-10 w-24 h-24 bg-red-650/[0.02] group-hover:bg-red-650/[0.04] rounded-full blur-xl transition-all duration-300"></div>

              <div>
                {/* Header title + vector wrap */}
                <div className="flex items-center gap-3.5 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-neutral-905 border border-neutral-800 flex items-center justify-center group-hover:border-red-500/50 transition-colors shrink-0">
                    {renderIcon(seg.icon)}
                  </div>
                  <h3 className="text-sm font-display font-bold text-white group-hover:text-red-500 transition-colors uppercase tracking-wider">
                    {seg.title}
                  </h3>
                </div>

                <div className="space-y-4">
                  {/* Common leak in user field */}
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-mono tracking-wider font-extrabold text-red-500 uppercase">
                      Gargalo Comum do Mercado
                    </span>
                    <ul className="space-y-1 text-xs text-neutral-400 font-sans pl-1">
                      {seg.painPoints.map((pain, i) => (
                        <li key={i} className="flex items-start gap-1.5 leading-relaxed">
                          <span className="text-red-600 mt-0.5 shrink-0">✕</span>
                          <span>{pain}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* B4D exact solution formula */}
                  <div className="space-y-1 pt-2.5 border-t border-neutral-900/60">
                    <span className="text-[10px] font-mono tracking-wider font-extrabold text-neutral-300 uppercase">
                      A Solução B4D
                    </span>
                    <p className="text-xs text-neutral-300 font-sans leading-relaxed">
                      {seg.solution}
                    </p>
                  </div>

                  {/* Premium Ads keywords indicators */}
                  <div className="flex flex-wrap gap-1.5 pt-3">
                    {seg.googleAdsKeywords.map((kw, i) => (
                      <span key={i} className="text-[9px] font-mono bg-neutral-900 border border-neutral-805/80 px-2 py-0.5 rounded text-neutral-500">
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Metric label & button */}
              <div className="mt-8 pt-5 border-t border-neutral-900/80 flex items-center justify-between">
                <div>
                  <p className="text-[9px] font-mono uppercase text-neutral-550 tracking-wider">
                    {seg.metricLabel}
                  </p>
                  <p className="text-xs text-neutral-250 font-mono font-bold">
                    {seg.metricValue}
                  </p>
                </div>

                <button
                  onClick={() => onOpenDiagnostic(seg.title)}
                  className="px-3.5 py-1.5 bg-neutral-900 hover:bg-red-650 text-neutral-300 hover:text-white text-xs font-semibold rounded-lg font-display transition-all cursor-pointer flex items-center gap-1 border border-neutral-800 hover:border-red-500/20"
                >
                  Diagnóstico
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* General local callout for other local small and medium businesses */}
        <div className="mt-12 p-6 rounded-2xl bg-neutral-950 border border-neutral-900 text-center max-w-4xl mx-auto space-y-4">
          <p className="text-sm text-neutral-300 font-sans leading-relaxed max-w-2xl mx-auto">
            Sua empresa não está listada acima? Fique tranquilo. Atendemos todos os tipos de <span className="text-white font-bold">Pequenas e Médias Empresas com faturamento ativo</span> na Baixada Santista estruturando canais idênticos de alta escala comercial.
          </p>
          <button
            onClick={() => onOpenDiagnostic('Outro Segmento Comercial')}
            className="px-5 py-2.5 bg-red-650 hover:bg-red-700 text-white font-display text-xs font-bold rounded-lg transition-all cursor-pointer inline-flex items-center gap-2"
          >
            <span>Consultar Viabilidade do meu Negócio</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
}

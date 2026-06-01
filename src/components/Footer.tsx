/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Mail, ShieldCheck, MapPin, Scale, Heart, Phone } from 'lucide-react';
import B4DLogo from './B4DLogo';

interface FooterProps {
  onOpenPrivacy: (type: 'privacy' | 'terms') => void;
}

export default function Footer({ onOpenPrivacy }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-neutral-950 border-t border-neutral-900 text-neutral-400 py-16 font-sans relative overflow-hidden select-none">
      
      {/* Top red separating line */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-red-650/30 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          
          {/* Logo & Corporate Tag line (LHS) */}
          <div className="md:col-span-5 space-y-4">
            <a href="#" className="flex items-center">
              <B4DLogo variant="compact" />
            </a>
            
            <p className="text-xs leading-relaxed text-neutral-500 max-w-sm">
              Modelagem de posicionamento estratégico de luxo, inteligência de IA comercial, e funis integrados de alta relevância nas redes do Google Ads e Meta Ads para empresas da Baixada Santista.
            </p>

            <div className="flex items-center gap-2 text-xs text-neutral-500">
              <MapPin className="w-3.5 h-3.5 text-red-500" />
              <span>Santos, São Vicente, Praia Grande e Guarujá • Baixada Santista</span>
            </div>
          </div>

          {/* Contact Specs (Middle) */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-white border-b border-neutral-900 pb-2">
              Direção e Contatos
            </h4>
            
            <ul className="space-y-3 text-xs text-neutral-400">
              <li className="flex items-center gap-2.5">
                <Mail className="w-3.5 h-3.5 text-red-500 shrink-0" />
                <a
                  href="mailto:josericardosantana84@gmail.com"
                  className="hover:text-white transition-colors"
                >
                  josericardosantana84@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-3.5 h-3.5 text-red-500 shrink-0" />
                <span className="text-neutral-500">Fale diretamente por WhatsApp</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Scale className="w-3.5 h-3.5 text-neutral-600 shrink-0" />
                <span>Estrategista: José Ricardo Santana</span>
              </li>
            </ul>
          </div>

          {/* Quick legal navigation (RHS) */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-white border-b border-neutral-900 pb-2">
              LGPD & Google Ads Standard
            </h4>
            
            <p className="text-[10px] text-neutral-550 leading-relaxed max-w-xs">
              Nossa assessoria opera sob conformidade ética rigorosa com os parâmetros de privacidade da LGPD. Seus dados e diagnósticos estratégicos de faturamento são confidenciais e exclusivos.
            </p>

            <div className="flex flex-wrap gap-4 text-xs pt-1">
              <button
                onClick={() => onOpenPrivacy('privacy')}
                className="hover:text-white transition-colors text-xs font-mono text-neutral-500 hover:underline cursor-pointer"
              >
                Declaração de Privacidade
              </button>
              <button
                onClick={() => onOpenPrivacy('terms')}
                className="hover:text-white transition-colors text-xs font-mono text-neutral-500 hover:underline cursor-pointer"
              >
                Termos de Uso
              </button>
            </div>
          </div>

        </div>

        {/* SEO Meta Index Terms Block - Elegant Footer Links Row */}
        <div className="mt-12 pt-6 border-t border-neutral-900/80">
          <p className="text-[9.5px] text-neutral-600 font-mono leading-relaxed" style={{ contentVisibility: 'auto' }}>
            <span className="text-neutral-500 font-bold">SEO Regional & Segmentos Atendidos:</span>{' '}
            <a href="#sobre" className="hover:text-neutral-400">Marketing Digital Guarujá</a> •{' '}
            <a href="#sobre" className="hover:text-neutral-400">Agência de Marketing Guarujá</a> •{' '}
            <a href="#sobre" className="hover:text-neutral-400">Consultoria de Marketing Guarujá</a> •{' '}
            <a href="#segmentos" className="hover:text-neutral-400">Marketing para Dentistas</a> •{' '}
            <a href="#segmentos" className="hover:text-neutral-400">Marketing para Imobiliárias</a> •{' '}
            <a href="#segmentos" className="hover:text-neutral-400">Marketing para Clínicas</a> •{' '}
            <a href="#sobre" className="hover:text-neutral-400">Captação de Clientes Guarujá</a> •{' '}
            <a href="#sobre" className="hover:text-neutral-400">Business 4 Digital</a>
          </p>
        </div>

        {/* Bottom copyright */}
        <div className="mt-6 pt-4 border-t border-neutral-900/40 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-neutral-600 font-mono">
          <div>
            &copy; {currentYear} Business 4 Digital. CNPJ registrado. Todos os direitos reservados.
          </div>
          <div className="flex items-center gap-1.5">
            <span>Desenvolvido com excelência estratégica por B4D</span>
            <Heart className="w-2.5 h-2.5 text-red-500 animate-pulse" />
          </div>
        </div>

      </div>
    </footer>
  );
}

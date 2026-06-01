/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, PhoneCall } from 'lucide-react';
import B4DLogo from './B4DLogo';

interface HeaderProps {
  onOpenDiagnostic: (segment?: string) => void;
}

export default function Header({ onOpenDiagnostic }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 font-sans ${
        isScrolled
          ? 'bg-black/90 backdrop-blur-md border-b border-neutral-900 py-3 shadow-lg'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* High-Fidelity Brand Logo from user upload */}
          <a href="#" className="flex items-center group">
            <B4DLogo variant="compact" />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            <a
              href="#problema"
              className="text-neutral-400 hover:text-white text-xs uppercase font-semibold tracking-wider transition-colors"
            >
              O Problema
            </a>
            <a
              href="#metodo"
              className="text-neutral-400 hover:text-white text-xs uppercase font-semibold tracking-wider transition-colors"
            >
              Método B4D
            </a>
            <a
              href="#segmentos"
              className="text-neutral-400 hover:text-white text-xs uppercase font-semibold tracking-wider transition-colors"
            >
              Para Quem É
            </a>
            <a
              href="#diagnostico"
              className="text-neutral-400 hover:text-white text-xs uppercase font-semibold tracking-wider transition-colors"
            >
              Como Funciona
            </a>
            <a
              href="#cases"
              className="text-neutral-400 hover:text-white text-xs uppercase font-semibold tracking-wider transition-colors"
            >
              Resultados
            </a>
            <a
              href="#sobre"
              className="text-neutral-400 hover:text-white text-xs uppercase font-semibold tracking-wider transition-colors"
            >
              Quem Somos
            </a>
          </nav>

          {/* CTA Button */}
          <div className="hidden sm:flex items-center gap-4">
            <button
              onClick={() => onOpenDiagnostic()}
              id="header-cta-btn"
              className="px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white text-xs uppercase tracking-wider font-bold rounded-lg transition-all cursor-pointer flex items-center gap-1.5 shadow-lg shadow-red-950/20"
            >
              <span>Diagnóstico Gratuito</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile menu toggle */}
          <div className="flex lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              id="mobile-menu-toggle"
              className="p-2 text-neutral-400 hover:text-white hover:bg-neutral-900 rounded-lg Transition"
              aria-label="Abrir Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-neutral-950 border-b border-neutral-900 shadow-2xl p-6 space-y-4 animate-fade-in">
          <nav className="flex flex-col gap-4 font-display">
            <a
              href="#problema"
              onClick={() => setMobileMenuOpen(false)}
              className="text-neutral-300 hover:text-white text-sm font-semibold tracking-wide py-2 border-b border-neutral-900/40"
            >
              O Problema
            </a>
            <a
              href="#metodo"
              onClick={() => setMobileMenuOpen(false)}
              className="text-neutral-300 hover:text-white text-sm font-semibold tracking-wide py-2 border-b border-neutral-900/40"
            >
              Método B4D
            </a>
            <a
              href="#segmentos"
              onClick={() => setMobileMenuOpen(false)}
              className="text-neutral-300 hover:text-white text-sm font-semibold tracking-wide py-2 border-b border-neutral-900/40"
            >
              Para Quem É
            </a>
            <a
              href="#diagnostico"
              onClick={() => setMobileMenuOpen(false)}
              className="text-neutral-300 hover:text-white text-sm font-semibold tracking-wide py-2 border-b border-neutral-900/40"
            >
              Como Funciona
            </a>
            <a
              href="#cases"
              onClick={() => setMobileMenuOpen(false)}
              className="text-neutral-300 hover:text-white text-sm font-semibold tracking-wide py-2 border-b border-neutral-900/40"
            >
              Casos de Sucesso
            </a>
            <a
              href="#sobre"
              onClick={() => setMobileMenuOpen(false)}
              className="text-neutral-300 hover:text-white text-sm font-semibold tracking-wide py-2"
            >
              Sobre o Fundador
            </a>
          </nav>
          <div className="pt-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenDiagnostic();
              }}
              id="mobile-drawer-cta-btn"
              className="w-full py-3 bg-red-600 hover:bg-red-700 text-white text-sm tracking-wide font-bold rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <PhoneCall className="w-4 h-4" />
              Solicitar Diagnóstico Estratégico
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

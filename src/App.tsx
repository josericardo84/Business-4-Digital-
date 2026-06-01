/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import Header from './components/Header';
import Hero from './components/Hero';
import AuthorityProof from './components/AuthorityProof';
import ProblemSection from './components/ProblemSection';
import ComparativeSection from './components/ComparativeSection';
import Methodology from './components/Methodology';
import Segments from './components/Segments';
import DiagnosticBreakdown from './components/DiagnosticBreakdown';
import AboutSection from './components/AboutSection';
import FAQ from './components/FAQ';
import CtaFinal from './components/CtaFinal';
import Footer from './components/Footer';
import WhatsAppModal from './components/WhatsAppModal';
import PrivacyModal from './components/PrivacyModal';

export default function App() {
  const [isDiagnosticOpen, setIsDiagnosticOpen] = useState(false);
  const [selectedSegmentForDiag, setSelectedSegmentForDiag] = useState('');
  const [privacyModalState, setPrivacyModalState] = useState<{
    isOpen: boolean;
    type: 'privacy' | 'terms';
  }>({
    isOpen: false,
    type: 'privacy',
  });

  const handleOpenDiagnostic = (segment: string = '') => {
    setSelectedSegmentForDiag(segment);
    setIsDiagnosticOpen(true);
  };

  const handleOpenPrivacy = (type: 'privacy' | 'terms') => {
    setPrivacyModalState({
      isOpen: true,
      type,
    });
  };

  return (
    <div className="relative min-h-screen bg-black text-neutral-100 font-sans antialiased overflow-x-hidden selection:bg-red-600 selection:text-white">
      <SpeedInsights />
      
      {/* Background elegant grid lines overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-20%,rgba(120,119,198,0.06),rgba(255,255,255,0))] -z-10 pointer-events-none"></div>

      {/* Header with state attachment */}
      <Header onOpenDiagnostic={() => handleOpenDiagnostic()} />

      <main>
        {/* Core Sections */}
        <Hero onOpenDiagnostic={() => handleOpenDiagnostic()} />
        
        {/* Prova de Autoridade: Desde 2019 ajudando empresas a crescer */}
        <AuthorityProof />
        
        <ProblemSection />
        
        {/* Seção Comparativa */}
        <ComparativeSection />
        
        <Methodology />
        
        <Segments onOpenDiagnostic={(seg) => handleOpenDiagnostic(seg)} />
        
        <DiagnosticBreakdown onOpenDiagnostic={() => handleOpenDiagnostic()} />
        
        <AboutSection />
        
        <FAQ />
        
        <CtaFinal onOpenDiagnostic={() => handleOpenDiagnostic()} />
      </main>

      {/* Footer with legal terms triggers */}
      <Footer onOpenPrivacy={(type) => handleOpenPrivacy(type)} />

      {/* Persistent interactive modal components */}
      <WhatsAppModal
        isOpen={isDiagnosticOpen}
        onClose={() => setIsDiagnosticOpen(false)}
        initialSegment={selectedSegmentForDiag}
      />

      <PrivacyModal
        isOpen={privacyModalState.isOpen}
        type={privacyModalState.type}
        onClose={() => setPrivacyModalState(prev => ({ ...prev, isOpen: false }))}
      />
    </div>
  );
}

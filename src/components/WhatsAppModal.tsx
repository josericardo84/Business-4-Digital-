/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send, CheckCircle2, ChevronRight, MessageSquare, ShieldCheck, MapPin, Building2, User2, BarChart3, Clock, Phone } from 'lucide-react';
import { FormData } from '../types';

interface WhatsAppModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialSegment?: string;
}

export default function WhatsAppModal({ isOpen, onClose, initialSegment = '' }: WhatsAppModalProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    name: '',
    businessName: '',
    segment: initialSegment || 'Odontologia',
    city: 'Santos',
    monthlyRevenue: 'Até R$ 20.000',
    phone: '',
    urgency: 'Imediato (menos de 30 dias)',
  });
  
  const [phoneError, setPhoneError] = useState('');

  // Handle outside click
  const handleOverlayClick = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).id === 'modal-overlay') {
      onClose();
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (name === 'phone') setPhoneError('');
  };

  // Pre-fill segment if modified outside
  React.useEffect(() => {
    if (initialSegment) {
      setFormData(prev => ({ ...prev, segment: initialSegment }));
    }
  }, [initialSegment]);

  const handleNextStep = () => {
    if (step === 1 && (!formData.name.trim() || !formData.businessName.trim())) {
      alert('Por favor, preencha o seu nome e o nome da sua empresa.');
      return;
    }
    setStep(prev => prev + 1);
  };

  const handlePrevStep = () => {
    setStep(prev => prev - 1);
  };

  const formatPhone = (val: string) => {
    // Basic phone formatting (e.g. 13999999999)
    let cleaned = val.replace(/\D/g, '');
    if (cleaned.length > 11) cleaned = cleaned.substring(0, 11);
    
    if (cleaned.length === 11) {
      return `(${cleaned.substring(0, 2)}) ${cleaned.substring(2, 7)}-${cleaned.substring(7)}`;
    } else if (cleaned.length === 10) {
      return `(${cleaned.substring(0, 2)}) ${cleaned.substring(2, 6)}-${cleaned.substring(6)}`;
    }
    return val;
  };

  const handlePhoneInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setFormData(prev => ({ ...prev, phone: formatPhone(val) }));
    setPhoneError('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Quick validation
    const cleanPhone = formData.phone.replace(/\D/g, '');
    if (cleanPhone.length < 10) {
      setPhoneError('Por favor, insira um número de WhatsApp válido.');
      return;
    }

    // Number of Jose Ricardo Santana (Consultant)
    // We can use a standard Brazilian WhatsApp format. Let's make it a high-conversion dynamic link.
    // If the user hasn't configured a key, we send it to José Ricardo Santana's standard template.
    // Let's use the provided email or a dynamic business contact structure. Let's use 5513997184282 as placeholder (Baixada Santista line) or a flexible link. Let's construct a premium text.
    const consultantWhatsApp = "5513997184282"; // Standard Santos region line or customizable
    
    const introText = `*SOLICITAÇÃO DE DIAGNÓSTICO ESTRATÉGICO - B4D* \n\n` + 
      `Olá, José Ricardo Santana! Gerei um diagnóstico inicial através da Landing Page B4D. Gostaria de agendar minha análise gratuita.\n\n` +
      `📌 *DADOS DO PROSPECTO*:\n` +
      `• *Nome do Gestor:* ${formData.name}\n` +
      `• *Empresa:* ${formData.businessName}\n` +
      `• *Segmento:* ${formData.segment}\n` +
      `• *Cidade:* ${formData.city} (Baixada Santista)\n\n` +
      `📊 *DIAGNÓSTICO COMERCIAL*:\n` +
      `• *Faturamento Mensal:* ${formData.monthlyRevenue}\n` +
      `• *Urgência de Escala:* ${formData.urgency}\n` +
      `• *WhatsApp:* ${formData.phone}\n\n` +
      `🚀 *Aguardando análise de Google, Instagram e Processo Comercial para agendar nosso call!*`;

    const encodedText = encodeURIComponent(introText);
    const whatsappUrl = `https://api.whatsapp.com/send?phone=${consultantWhatsApp}&text=${encodedText}`;
    
    // Open WhatsApp
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    
    // Advance to completed frame
    setStep(4);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div
        id="modal-overlay"
        onClick={handleOverlayClick}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
      >
        <motion.div
          id="whatsapp-modal"
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="relative w-full max-w-2xl overflow-hidden border border-neutral-800 bg-neutral-950 rounded-2xl shadow-2xl shadow-red-950/20"
        >
          {/* Accent red top glow */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-red-600 via-red-500 to-transparent"></div>

          {/* Header */}
          <div className="px-6 pt-6 pb-4 flex items-center justify-between border-b border-neutral-900">
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 text-[10px] font-mono tracking-wider font-semibold text-red-500 uppercase bg-red-500/10 rounded border border-red-500/20">
                  Etapa {step <= 3 ? step : 3}/3
                </span>
                <span className="text-neutral-500 text-xs font-mono">| Diagnóstico Estratégico</span>
              </div>
              <h3 className="mt-1 text-xl font-display font-medium text-white">
                {step === 1 && 'Dados sobre sua empresa'}
                {step === 2 && 'Diagnóstico operacional'}
                {step === 3 && 'Conclusão & Agendamento'}
                {step === 4 && 'Diagnóstico Enviado!'}
              </h3>
            </div>
            <button
              onClick={onClose}
              id="close-modal-btn"
              className="p-1.5 text-neutral-400 hover:text-white bg-neutral-900/50 hover:bg-neutral-900 rounded-lg Transition"
              aria-label="Fechar"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Form Content */}
          <form onSubmit={handleSubmit} className="p-6">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4"
                >
                  <p className="text-neutral-400 text-sm leading-relaxed mb-4">
                    Para preparar um diagnóstico preciso de suas campanhas e posicionamento digital na Baixada Santista, informe-nos o básico sobre seu negócio:
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Your Name */}
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-300 mb-1.5 flex items-center gap-1.5">
                        <User2 className="w-3.5 h-3.5 text-red-500" />
                        Seu Nome Completo *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Ex: Dr. Marcelo Ramos"
                        className="w-full px-4 py-3 bg-neutral-900 text-white placeholder-neutral-500 rounded-xl border border-neutral-800 focus:outline-none focus:border-red-500 transition-all font-sans text-sm"
                      />
                    </div>

                    {/* Business Name */}
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-300 mb-1.5 flex items-center gap-1.5">
                        <Building2 className="w-3.5 h-3.5 text-red-500" />
                        Nome da Empresa *
                      </label>
                      <input
                        type="text"
                        name="businessName"
                        required
                        value={formData.businessName}
                        onChange={handleInputChange}
                        placeholder="Ex: OdontoPlus Santos"
                        className="w-full px-4 py-3 bg-neutral-900 text-white placeholder-neutral-500 rounded-xl border border-neutral-800 focus:outline-none focus:border-red-500 transition-all font-sans text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Segment */}
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-300 mb-1.5 flex items-center gap-1.5">
                        <Building2 className="w-3.5 h-3.5 text-red-500" />
                        Segmento de Atuação *
                      </label>
                      <select
                        name="segment"
                        value={formData.segment}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-neutral-900 text-white rounded-xl border border-neutral-800 focus:outline-none focus:border-red-500 transition-all font-sans text-sm cursor-pointer"
                      >
                        <option value="Odontologia">Clínicas Odontológicas</option>
                        <option value="Estética">Clínicas de Estética / Dermatologia</option>
                        <option value="Imobiliárias">Imobiliárias / Corretores</option>
                        <option value="Advocacia">Escritórios de Advocacia</option>
                        <option value="Academias">Academias / Studios Fitness</option>
                        <option value="Energia Solar">Empresas de Energia Solar</option>
                        <option value="Negócios Locais">Outro Negócio Local</option>
                      </select>
                    </div>

                    {/* City (Baixada Santista Focus) */}
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-300 mb-1.5 flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-red-500" />
                        Cidade de Operação *
                      </label>
                      <select
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-neutral-900 text-white rounded-xl border border-neutral-800 focus:outline-none focus:border-red-500 transition-all font-sans text-sm cursor-pointer"
                      >
                        <option value="Santos">Santos / SP</option>
                        <option value="Guarujá">Guarujá / SP</option>
                        <option value="Praia Grande">Praia Grande / SP</option>
                        <option value="São Vicente">São Vicente / SP</option>
                        <option value="Cubatão / Bertioga">Outra cidade da Baixada</option>
                        <option value="São Paulo / Outra">Outra região / SP</option>
                      </select>
                    </div>
                  </div>

                  <div className="pt-4 flex justify-end">
                    <button
                      type="button"
                      onClick={handleNextStep}
                      className="px-6 py-3 bg-neutral-900 text-white hover:bg-neutral-800 border border-neutral-800 rounded-xl flex items-center gap-2 font-display font-medium text-sm transition-all"
                    >
                      Avançar Diagnóstico
                      <ChevronRight className="w-4 h-4 text-red-500" />
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4"
                >
                  <p className="text-neutral-400 text-sm leading-relaxed mb-4">
                    Estas informações ajudam a entender a maturidade do seu departamento de vendas atual e o tamanho da oportunidade oculta no Google/Instagram.
                  </p>

                  <div className="space-y-4">
                    {/* Monthly Revenue Option */}
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-300 mb-2 flex items-center gap-1.5">
                        <BarChart3 className="w-3.5 h-3.5 text-red-500" />
                        Faturamento Mensal Médio da Empresa
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {[
                          'Até R$ 20.000',
                          'R$ 20.000 - R$ 50.000',
                          'R$ 50.000 - R$ 100.000',
                          'Acima de R$ 100.000',
                        ].map((option) => (
                          <label
                            key={option}
                            className={`p-3.5 rounded-xl border flex items-center gap-3 cursor-pointer text-xs transition-all ${
                              formData.monthlyRevenue === option
                                ? 'bg-red-500/10 border-red-500 text-white'
                                : 'bg-neutral-900 border-neutral-800 text-neutral-400 hover:border-neutral-700 hover:text-neutral-200'
                            }`}
                          >
                            <input
                              type="radio"
                              name="monthlyRevenue"
                              value={option}
                              checked={formData.monthlyRevenue === option}
                              onChange={handleInputChange}
                              className="accent-red-500 h-4 w-4 shrink-0"
                            />
                            {option}
                          </label>
                        ))}
                      </div>
                    </div>

                    {/* Scale Urgency */}
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-300 mb-2 flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-red-500" />
                        Em quanto tempo deseja estruturar a captação previsível?
                      </label>
                      <div className="grid grid-cols-1 gap-2.5">
                        {[
                          'Imediato (menos de 30 dias - Necessitamos novos clientes)',
                          'Projetando para daqui 2 meses',
                          'Apenas entendendo o potencial de crescimento por enquanto',
                        ].map((option) => (
                          <label
                            key={option}
                            className={`p-3 rounded-xl border flex items-center gap-3 cursor-pointer text-xs transition-all ${
                              formData.urgency === option
                                ? 'bg-red-500/10 border-red-500 text-white'
                                : 'bg-neutral-900 border-neutral-800 text-neutral-400 hover:border-neutral-700 hover:text-neutral-200'
                            }`}
                          >
                            <input
                              type="radio"
                              name="urgency"
                              value={option}
                              checked={formData.urgency === option}
                              onChange={handleInputChange}
                              className="accent-red-500 h-4 w-4 shrink-0"
                            />
                            {option}
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 flex justify-between">
                    <button
                      type="button"
                      onClick={handlePrevStep}
                      className="px-5 py-3 text-neutral-400 hover:text-white bg-transparent rounded-xl text-sm font-medium transition-all"
                    >
                      Voltar
                    </button>

                    <button
                      type="button"
                      onClick={handleNextStep}
                      className="px-6 py-3 bg-neutral-900 text-white hover:bg-neutral-800 border border-neutral-800 rounded-xl flex items-center gap-2 font-display font-medium text-sm transition-all"
                    >
                      Avançar para Agendamento
                      <ChevronRight className="w-4 h-4 text-red-500" />
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4"
                >
                  <p className="text-neutral-400 text-sm leading-relaxed mb-3">
                    Pronto! Iniciaremos a auditoria prévia do seu posicionamento, funil comercial e presença local no Google. Insira abaixo seu WhatsApp para conectá-lo à nossa assessoria direta.
                  </p>

                  <div className="bg-neutral-900/50 border border-neutral-800/80 rounded-2xl p-4 space-y-2.5 mb-2">
                    <h4 className="text-xs font-mono text-neutral-300 font-bold uppercase tracking-widest flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-red-500" />
                      Garantia de Confidencialidade
                    </h4>
                    <p className="text-[11px] text-neutral-400 leading-relaxed font-sans">
                      Suas credenciais, faturamento estratégico e informações operacionais são seguras. Nossas auditorias seguem estrito sigilo de consultoria de acordo com a LGPD.
                    </p>
                  </div>

                  {/* Phone Input with validation check */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-300 mb-1.5 flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-red-500" />
                      Seu WhatsApp Comercial *
                    </label>
                    <input
                      type="tel"
                      required
                      name="phone"
                      value={formData.phone}
                      onChange={handlePhoneInput}
                      placeholder="Ex: (13) 99718-4282"
                      className={`w-full px-4 py-3.5 bg-neutral-950 text-white placeholder-neutral-600 rounded-xl border transition-all font-sans text-base ${
                        phoneError ? 'border-red-600 focus:border-red-600 ring-1 ring-red-600' : 'border-neutral-800 focus:border-red-500'
                      }`}
                    />
                    {phoneError && (
                      <p className="mt-1.5 text-xs text-red-500 font-sans">{phoneError}</p>
                    )}
                    <span className="block mt-1 text-[11px] text-neutral-500 font-mono">
                      Formato recomendado: (DDD) 9XXXX-XXXX (Prefencialmente com DDD 13 da Baixada)
                    </span>
                  </div>

                  <div className="pt-4 flex justify-between items-center">
                    <button
                      type="button"
                      onClick={handlePrevStep}
                      className="px-5 py-3 text-neutral-400 hover:text-white bg-transparent rounded-xl text-sm font-medium transition-all"
                    >
                      Voltar
                    </button>

                    <button
                      type="submit"
                      className="px-7 py-3.5 bg-red-600 hover:bg-red-700 text-white rounded-xl flex items-center gap-2.5 font-display font-medium text-sm shadow-lg shadow-red-950/40 transition-all cursor-pointer transform hover:-translate-y-0.5 active:translate-y-0"
                    >
                      <MessageSquare className="w-4 h-4" />
                      Enviar e Falar no WhatsApp
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 4 && (
                <motion.div
                  key="step4"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  className="py-10 text-center space-y-6"
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-950 border border-red-500/30 text-red-500">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  
                  <div className="max-w-md mx-auto space-y-2">
                    <h4 className="text-xl font-display font-medium text-white">
                      Seu Diagnóstico foi gerado!
                    </h4>
                    <p className="text-neutral-400 text-sm leading-relaxed">
                      Sua solicitação de auditoria prévia de posicionamento e anúncios foi estruturada com sucesso.
                    </p>
                  </div>

                  <div className="bg-neutral-900 border border-neutral-800/80 rounded-2xl p-4 max-w-md mx-auto">
                    <p className="text-xs text-neutral-400 leading-relaxed font-sans">
                      Se a nova aba do WhatsApp não tiver aberto automaticamente, clique no botão abaixo para iniciar seu chat com o especialista <span className="text-white font-medium">José Ricardo Santana</span> e agendar seu call técnico.
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        // Resubmit/redirect fallback
                        const consultantWhatsApp = "5513997184282";
                        const introText = `*SOLICITAÇÃO DE DIAGNÓSTICO ESTRATÉGICO - B4D* \n\n` + 
                          `Olá, José Ricardo Santana! Gerei um diagnóstico inicial através da Landing Page B4D. Gostaria de agendar minha análise gratuita.\n\n` +
                          `📌 *DADOS DO PROSPECTO*:\n` +
                          `• *Nome do Gestor:* ${formData.name}\n` +
                          `• *Empresa:* ${formData.businessName}\n` +
                          `• *Segmento:* ${formData.segment}\n` +
                          `• *Cidade:* ${formData.city} (Baixada Santista)\n\n` +
                          `📊 *DIAGNÓSTICO COMERCIAL*:\n` +
                          `• *Faturamento:* ${formData.monthlyRevenue}\n` +
                          `• *WhatsApp:* ${formData.phone}\n\n` +
                          `🚀 *Aguardando análise estratégica!*`;
                        window.open(`https://api.whatsapp.com/send?phone=${consultantWhatsApp}&text=${encodeURIComponent(introText)}`, '_blank');
                      }}
                      className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-medium font-display text-xs rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer"
                    >
                      <MessageSquare className="w-4 h-4" />
                      Reabrir Chat WhatsApp
                    </button>
                    
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        setStep(1);
                      }}
                      className="px-6 py-3 bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-neutral-300 font-medium font-display text-xs rounded-xl transition-all"
                    >
                      Voltar ao Site
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
          
          {/* Progress gauge bar */}
          {step <= 3 && (
            <div className="h-1 bg-neutral-900 w-full">
              <div
                className="h-full bg-red-600 transition-all duration-300"
                style={{ width: `${(step / 3) * 100}%` }}
              ></div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

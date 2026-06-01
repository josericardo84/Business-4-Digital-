/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { X, Lock, FileText, CheckCircle } from 'lucide-react';

interface PrivacyModalProps {
  isOpen: boolean;
  type: 'privacy' | 'terms';
  onClose: () => void;
}

export default function PrivacyModal({ isOpen, type, onClose }: PrivacyModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm select-none font-sans">
      <div className="relative w-full max-w-xl max-h-[80vh] overflow-y-auto border border-neutral-800 bg-neutral-950 rounded-2xl p-6 sm:p-8 space-y-6">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-neutral-900 pb-4">
          <div className="flex items-center gap-2.5">
            {type === 'privacy' ? (
              <>
                <Lock className="w-5 h-5 text-red-500" />
                <h3 className="text-lg font-display font-bold text-white uppercase">Políticas de Privacidade</h3>
              </>
            ) : (
              <>
                <FileText className="w-5 h-5 text-red-500" />
                <h3 className="text-lg font-display font-bold text-white uppercase">Termos de Serviço</h3>
              </>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-neutral-400 hover:text-white bg-neutral-900/50 hover:bg-neutral-900 rounded-lg transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Narrative */}
        <div className="space-y-4 text-xs sm:text-sm text-neutral-400 leading-relaxed font-sans overflow-y-auto max-h-[50vh]">
          {type === 'privacy' ? (
            <>
              <p className="text-white font-medium">1. Consentimento de Dados de Consultoria</p>
              <p>
                Ao preencher os dados de diagnóstico da Business 4 Digital (B4D), você concorda com o envio de informações fundamentais sobre o segmento de sua empresa, receita provável e contato direto para fins de auditoria de publicidade e aconselhamento comercial.
              </p>
              
              <p className="text-white font-medium">2. Uso e Proteção de Informações</p>
              <p>
                Os seus dados econômicos estimativos e de campanhas anteriores são processados com absoluta confidencialidade pessoal e empresarial de acordo com o marco regulatório da LGPD (Lei Geral de Proteção de Dados Pessoais). Jamais realizamos cessão, venda ou revenda de bases de leads cadastrados a terceiros.
              </p>

              <p className="text-white font-medium">3. Segurança do WhatsApp</p>
              <p>
                Seu contato é enviado de forma direta para o WhatsApp de nossa equipe para facilitar o agendamento de chamadas de vídeo. Você pode solicitar a remoção ou encerramento do diálogo administrativo a qualquer instante.
              </p>
            </>
          ) : (
            <>
              <p className="text-white font-medium">1. Escopo de Trabalho de Consultoria</p>
              <p>
                A Business 4 Digital (B4D) assessora a estrutura comercial e setup de tráfego de negócios locais. O resultado operacional de vendas gerado por nossas campanhas depende intrinsecamente do empenho e agilidade de atendimento comercial por parte das secretárias e corretores do cliente.
              </p>
              
              <p className="text-white font-medium">2. Direitos de Propriedade Técnica</p>
              <p>
                Todos os materiais de treinamento comercial, modelos de scripts de WhatsApp e estruturas de páginas entregues sob regime de consultoria são de uso exclusivo e intransferível do contratante na Baixada Santista e região acordada.
              </p>

              <p className="text-white font-medium">3. Isenção de Custos Extras</p>
              <p>
                O Diagnóstico Estratégico inicial fornecido gratuitamente por José Ricardo Santana é uma auditoria expositiva e não obriga o interessado a formalizar qualquer vínculo de pagamento contínuo posterior.
              </p>
            </>
          )}
        </div>

        {/* Button */}
        <div className="pt-4 border-t border-neutral-900 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 bg-neutral-900 hover:bg-neutral-800 text-white rounded-lg text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer"
          >
            Entendido
          </button>
        </div>

      </div>
    </div>
  );
}

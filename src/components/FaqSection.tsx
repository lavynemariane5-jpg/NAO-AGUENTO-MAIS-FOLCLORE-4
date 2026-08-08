import React, { useState } from 'react';
import { FAQS } from '../data';
import { ChevronDown, HelpCircle, MessageCircle } from 'lucide-react';

interface FaqSectionProps {
  onSupportClick: () => void;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ onSupportClick }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-16 md:py-24 bg-white border-b border-stone-200/80">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-stone-100 text-stone-800 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-3 border border-stone-200">
            <HelpCircle className="w-4 h-4 text-emerald-600" />
            <span>TIRA-DÚVIDAS</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight leading-tight">
            Perguntas frequentes
          </h2>

          <p className="text-stone-600 text-base mt-2">
            Clique na pergunta para visualizar a resposta completa.
          </p>
        </div>

        {/* Accordions */}
        <div className="space-y-3">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.id}
                className={`rounded-2xl border transition-all duration-200 ${
                  isOpen
                    ? 'border-emerald-500 bg-emerald-50/40 shadow-sm'
                    : 'border-stone-200/90 bg-white hover:border-stone-300'
                }`}
              >
                <button
                  onClick={() => toggleAccordion(index)}
                  className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="font-extrabold text-stone-900 text-base sm:text-lg">
                    {faq.question}
                  </span>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${isOpen ? 'bg-emerald-600 text-white rotate-180' : 'bg-stone-100 text-stone-600'}`}>
                    <ChevronDown className="w-5 h-5" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-6 sm:px-6 sm:pb-6 text-stone-700 text-sm sm:text-base leading-relaxed border-t border-emerald-100/60 pt-4 animate-fadeIn">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Support Callout */}
        <div className="mt-10 p-6 bg-stone-50 rounded-2xl border border-stone-200 text-center flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <h4 className="font-bold text-stone-900 text-sm">Ainda tem alguma dúvida específica?</h4>
            <p className="text-xs text-stone-600 mt-0.5">Nossa equipe de suporte pedagógico está à disposição para te ajudar.</p>
          </div>
          <button
            onClick={onSupportClick}
            className="shrink-0 bg-stone-900 hover:bg-stone-800 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition-colors flex items-center gap-2 cursor-pointer"
          >
            <MessageCircle className="w-4 h-4 text-emerald-400" />
            <span>Falar com o Suporte</span>
          </button>
        </div>

      </div>
    </section>
  );
};

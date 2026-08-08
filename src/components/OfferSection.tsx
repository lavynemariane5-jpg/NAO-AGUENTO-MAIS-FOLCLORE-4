import React from 'react';
import { OFFER_DETAILS } from '../data';
import { Check, ShieldCheck, Zap, Sparkles, Lock, CreditCard, QrCode } from 'lucide-react';

interface OfferSectionProps {
  onBuyClick: () => void;
}

export const OfferSection: React.FC<OfferSectionProps> = ({ onBuyClick }) => {
  return (
    <section id="oferta" className="py-16 md:py-24 bg-gradient-to-b from-stone-900 via-emerald-950 to-stone-950 text-white relative overflow-hidden">
      
      {/* Background glow effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-amber-400 text-stone-950 font-extrabold px-4 py-1.5 rounded-full text-xs sm:text-sm uppercase tracking-wider shadow-md mb-4">
            <span>🇧🇷 OFERTA ESPECIAL DE LANÇAMENTO</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Leve o Kit Folclore Brasileiro Completo hoje! 🇧🇷
          </h2>

          <p className="text-emerald-200 text-base sm:text-lg mt-3 max-w-xl mx-auto">
            Aproveite o preço promocional e receba todo o material pronto para imprimir direto no seu e-mail.
          </p>
        </div>

        {/* Central Pricing Card */}
        <div className="bg-white text-stone-900 rounded-3xl p-6 sm:p-10 shadow-2xl border-4 border-amber-400 relative">
          
          {/* Discount Tag */}
          <div className="absolute -top-5 right-6 sm:right-10 bg-red-600 text-white font-extrabold text-xs sm:text-sm px-4 py-1.5 rounded-full shadow-lg border border-red-500 flex items-center gap-1">
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>{OFFER_DETAILS.discountPercentage} DE DESCONTO HOJE</span>
          </div>

          <div className="grid md:grid-cols-12 gap-8 items-center">
            
            {/* Left Column: What's included checklist */}
            <div className="md:col-span-7 border-b md:border-b-0 md:border-r border-stone-200 pb-6 md:pb-0 md:pr-6">
              <h3 className="text-xl sm:text-2xl font-extrabold text-stone-900 mb-2">
                KIT FOLCLORE BRASILEIRO COMPLETO
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 mb-6">
                Tudo o que você precisa para uma semana pedagógica inesquecível.
              </p>

              <ul className="space-y-3">
                {OFFER_DETAILS.includes.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm font-semibold text-stone-800">
                    <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Column: Price Tag & Big CTA */}
            <div className="md:col-span-5 flex flex-col items-center text-center">
              
              <div className="bg-emerald-50 rounded-2xl p-4 w-full mb-6 border border-emerald-200">
                <span className="text-xs font-bold text-stone-500 uppercase tracking-wider block">
                  De <span className="line-through">{OFFER_DETAILS.regularPrice}</span> por apenas:
                </span>
                
                <div className="my-1">
                  <span className="text-3xl sm:text-4xl lg:text-5xl font-black text-emerald-800 tracking-tight">
                    {OFFER_DETAILS.currentPrice}
                  </span>
                </div>

                <span className="text-xs font-bold text-emerald-700 block">
                  Pagamento {OFFER_DETAILS.installments}
                </span>
              </div>

              {/* Big CTA Button */}
              <button
                onClick={onBuyClick}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-lg sm:text-xl py-4 px-6 rounded-2xl shadow-cta transition-all transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2 cursor-pointer group"
              >
                <span>QUERO MEU KIT AGORA</span>
                <Sparkles className="w-5 h-5 text-amber-300 group-hover:rotate-12 transition-transform" />
              </button>

              {/* Reassurance Tags */}
              <div className="mt-4 space-y-2 text-xs text-stone-600 font-semibold w-full">
                <div className="flex items-center justify-center gap-1.5 text-emerald-800">
                  <Lock className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Pagamento seguro e criptografado</span>
                </div>
                <div className="flex items-center justify-center gap-1.5 text-stone-600">
                  <Zap className="w-3.5 h-3.5 text-amber-500" />
                  <span>Acesso digital imediato após confirmação</span>
                </div>
              </div>

              {/* Payment icons */}
              <div className="mt-4 pt-3 border-t border-stone-200/80 w-full flex items-center justify-center gap-3 text-stone-400 text-xs">
                <div className="flex items-center gap-1 font-bold text-stone-700">
                  <QrCode className="w-4 h-4 text-emerald-600" />
                  <span>Pix (Instantâneo)</span>
                </div>
                <span>•</span>
                <div className="flex items-center gap-1 font-bold text-stone-700">
                  <CreditCard className="w-4 h-4 text-blue-600" />
                  <span>Cartão de Crédito</span>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

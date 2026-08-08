import React from 'react';
import { ShieldCheck, Check, Heart, Award } from 'lucide-react';

export const GuaranteeSection: React.FC = () => {
  return (
    <section className="py-16 md:py-20 bg-emerald-50/60 border-y border-emerald-200/80">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-emerald-200 shadow-card flex flex-col md:flex-row items-center gap-8">
          
          {/* Guarantee Badge Seal */}
          <div className="shrink-0 flex flex-col items-center">
            <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-emerald-100 border-4 border-emerald-500 flex flex-col items-center justify-center text-center p-3 shadow-md relative">
              <Award className="w-8 h-8 text-emerald-700 mb-0.5" />
              <span className="text-xl font-black text-emerald-950 leading-none">7 DIAS</span>
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-800">GARANTIA</span>
              <div className="absolute -bottom-2 bg-emerald-700 text-white text-[9px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                100% SEGURO
              </div>
            </div>
          </div>

          {/* Text Content */}
          <div className="text-center md:text-left">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight leading-tight mb-3">
              Você pode conhecer o material sem preocupação! 💚
            </h2>

            <p className="text-stone-600 text-sm sm:text-base leading-relaxed mb-4">
              Você terá um prazo de 7 dias de garantia incondicional para baixar os PDFs, analisar todos os detalhes na sua casa e verificar se o material atende perfeitamente às suas expectativas pedagógicas. Caso por qualquer motivo não fique satisfeita, você poderá solicitar o reembolso integral dentro do prazo.
            </p>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-2 text-xs font-bold text-emerald-900">
              <span className="inline-flex items-center gap-1 bg-emerald-100/90 px-3 py-1 rounded-lg border border-emerald-300">
                <Check className="w-4 h-4 text-emerald-700" />
                Compra Segura
              </span>
              <span className="inline-flex items-center gap-1 bg-emerald-100/90 px-3 py-1 rounded-lg border border-emerald-300">
                <ShieldCheck className="w-4 h-4 text-emerald-700" />
                Garantia Incondicional
              </span>
              <span className="inline-flex items-center gap-1 bg-emerald-100/90 px-3 py-1 rounded-lg border border-emerald-300">
                <Heart className="w-4 h-4 text-emerald-700" />
                Risco Zero
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

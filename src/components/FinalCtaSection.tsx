import React from 'react';
import { Sparkles, ArrowRight, CheckCircle2 } from 'lucide-react';

interface FinalCtaSectionProps {
  onBuyClick: () => void;
}

export const FinalCtaSection: React.FC<FinalCtaSectionProps> = ({ onBuyClick }) => {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-emerald-800 via-emerald-900 to-stone-900 text-white relative overflow-hidden text-center">
      
      {/* Background shapes */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_30%,rgba(251,191,36,0.15),transparent_50%)] pointer-events-none" />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        
        <div className="inline-flex items-center gap-2 bg-amber-400 text-stone-950 font-extrabold px-4 py-1.5 rounded-full text-xs uppercase tracking-wider shadow-md mb-6">
          <span>🇧🇷 PRONTO PARA IMPRIMIR</span>
        </div>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight max-w-3xl mx-auto">
          Leve o folclore brasileiro para a sua sala de aula de um jeito muito mais divertido! 🇧🇷
        </h2>

        <p className="text-emerald-100 text-base sm:text-xl font-medium mt-4 mb-8 max-w-2xl mx-auto">
          Tenha materiais prontos, criativos e pensados para facilitar sua rotina.
        </p>

        {/* Action Button */}
        <div className="flex flex-col items-center gap-3">
          <button
            onClick={onBuyClick}
            className="w-full sm:w-auto bg-amber-400 hover:bg-amber-300 text-stone-950 font-black text-xl sm:text-2xl px-10 py-5 rounded-2xl shadow-2xl transition-all transform hover:scale-105 active:scale-95 flex items-center justify-center gap-3 cursor-pointer group"
          >
            <span>QUERO O KIT COMPLETO</span>
            <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </button>

          <p className="text-xs sm:text-sm text-emerald-200 font-medium flex items-center gap-2 mt-2">
            <CheckCircle2 className="w-4 h-4 text-amber-400" />
            Acesso imediato • Download digital em PDF • 7 dias de garantia
          </p>
        </div>

      </div>
    </section>
  );
};

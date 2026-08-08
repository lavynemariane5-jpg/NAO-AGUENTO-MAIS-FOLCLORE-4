import React from 'react';
import { BONUSES } from '../data';
import { Gift, Eye, CheckCircle, Sparkles } from 'lucide-react';

interface BonusSectionProps {
  onPreviewClick: (imageUrl: string, title: string) => void;
  onBuyClick: () => void;
}

export const BonusSection: React.FC = ({
  onPreviewClick,
  onBuyClick,
}) => {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-amber-50/50 via-amber-100/30 to-stone-50 relative overflow-hidden border-b border-amber-200/60">
      
      {/* Decorative ambient background elements */}
      <div className="absolute -top-12 -right-12 w-64 h-64 bg-amber-200/50 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-emerald-200/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 bg-amber-400 text-stone-950 font-extrabold px-4 py-1.5 rounded-full text-xs sm:text-sm uppercase tracking-wider shadow-sm mb-3">
            <Gift className="w-4 h-4 fill-stone-950" />
            <span>PRESENTE ESPECIAL PARA VOCÊ</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-stone-900 tracking-tight leading-tight">
            E ainda tem MAIS! 🎁
          </h2>

          <p className="text-stone-700 text-base sm:text-lg font-semibold mt-3 max-w-2xl mx-auto">
            Além do Kit Folclore Brasileiro Completo, você também recebe bônus especiais inclusos 100% gratuitamente hoje.
          </p>
        </div>

        {/* Bonus Cards Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {BONUSES.map((bonus) => (
            <div
              key={bonus.id}
              className="bg-white rounded-3xl p-6 border-2 border-amber-300 shadow-card hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative group"
            >
              {/* FREE Badge */}
              <div className="absolute -top-3.5 right-6 bg-red-600 text-white text-xs font-extrabold px-3 py-1 rounded-full shadow-md flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span>GRÁTIS HOJE</span>
              </div>

              <div>
                {/* Title */}
                <h3 className="text-lg font-extrabold text-stone-900 mb-1 leading-snug group-hover:text-amber-700 transition-colors pt-2">
                  {bonus.title}
                </h3>
                <span className="text-xs font-bold text-amber-800 bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-200 inline-block mb-3">
                  {bonus.subtitle}
                </span>

                <p className="text-stone-600 text-sm leading-relaxed mb-4">
                  {bonus.description}
                </p>
              </div>

              <div>
                {/* Image Preview */}
                <div className="relative rounded-2xl overflow-hidden border border-stone-200 bg-stone-100 mb-4">
                  <img
                    src={bonus.image}
                    alt={bonus.title}
                    className="w-full h-44 object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <button
                    onClick={() => onPreviewClick(bonus.image, `${bonus.title} — Amostra do Bônus`)}
                    className="absolute inset-0 bg-stone-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-bold gap-1.5 cursor-pointer"
                  >
                    <Eye className="w-4 h-4" />
                    <span>Ver Amostra</span>
                  </button>
                </div>

                {/* Price Striked comparison */}
                <div className="pt-3 border-t border-stone-100 flex items-center justify-between text-xs">
                  <span className="text-stone-600 line-through font-medium">{bonus.value}</span>
                  <span className="text-emerald-700 font-extrabold flex items-center gap-1">
                    <CheckCircle className="w-3.5 h-3.5" />
                    INCLUSO NO KIT
                  </span>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* CTA Link to Offer */}
        <div className="mt-12 text-center">
          <button
            onClick={onBuyClick}
            className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-lg px-8 py-4 rounded-2xl shadow-cta transition-transform transform hover:scale-105 active:scale-95 cursor-pointer inline-flex items-center gap-2"
          >
            <span>QUERO MEU KIT + TODOS OS BÔNUS</span>
            <Gift className="w-5 h-5 text-amber-300" />
          </button>
        </div>

      </div>
    </section>
  );
};

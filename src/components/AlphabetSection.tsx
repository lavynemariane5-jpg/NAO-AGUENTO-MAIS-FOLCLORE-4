import React from 'react';
import { ALFABETO_IMAGE } from '../data';
import { Sparkles, Eye, ZoomIn, Type } from 'lucide-react';

interface AlphabetSectionProps {
  onPreviewClick: (imageUrl: string, title: string) => void;
  onBuyClick: () => void;
}

export const AlphabetSection: React.FC<AlphabetSectionProps> = ({
  onPreviewClick,
  onBuyClick,
}) => {
  return (
    <section className="py-16 md:py-20 bg-stone-100/70 border-t border-stone-200/80 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 bg-emerald-100 border border-emerald-300 text-emerald-900 px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider mb-3 shadow-2xs">
            <Type className="w-4 h-4 text-emerald-600" />
            <span>ALFABETO COMPLETO DE A A Z</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight leading-tight">
            Alfabeto Ilustrado do Folclore Brasileiro
          </h2>

          <p className="text-stone-600 text-base sm:text-lg font-medium mt-3">
            Aprender brincando é manter nossa cultura viva! Letras ilustradas em alta definição para decorar e alfabetizar.
          </p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-3xl p-4 sm:p-8 border border-stone-200/90 shadow-card relative group hover:shadow-2xl transition-all duration-300">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-4 border-b border-stone-100">
            <div className="flex items-center gap-2 text-stone-800 font-extrabold text-sm sm:text-base">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>Alfabeto em Formato Pronto para Impressão (PDF)</span>
            </div>
            
            <span className="text-xs font-semibold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              A a Z Ilustrado
            </span>
          </div>

          {/* Image */}
          <div className="relative rounded-2xl overflow-hidden bg-stone-100 border border-stone-200/80 group-hover:border-emerald-300 transition-colors">
            <img
              src={ALFABETO_IMAGE}
              alt="Alfabeto Ilustrado do Folclore Brasileiro - De A a Z"
              className="w-full h-auto object-cover rounded-2xl transform transition-transform duration-500 group-hover:scale-[1.01]"
              referrerPolicy="no-referrer"
            />

            <button
              onClick={() =>
                onPreviewClick(
                  ALFABETO_IMAGE,
                  'Alfabeto Ilustrado do Folclore Brasileiro — Visualização Completa de A a Z'
                )
              }
              className="absolute inset-0 bg-stone-900/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer backdrop-blur-xs"
            >
              <div className="bg-white text-stone-900 font-extrabold text-sm sm:text-base px-6 py-3 rounded-2xl shadow-2xl flex items-center gap-2 transform group-hover:scale-105 transition-transform border border-stone-200">
                <ZoomIn className="w-5 h-5 text-emerald-600" />
                <span>CLIQUE PARA AMPLIAR O ALFABETO</span>
              </div>
            </button>
          </div>

          {/* Action Footer */}
          <div className="mt-6 pt-6 border-t border-stone-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs sm:text-sm text-stone-600">
              Incluso no <strong>Kit Folclore Brasileiro Completo</strong> em altíssima qualidade para imprimir.
            </p>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              <button
                onClick={() =>
                  onPreviewClick(
                    ALFABETO_IMAGE,
                    'Alfabeto Ilustrado do Folclore Brasileiro — Visualização de A a Z'
                  )
                }
                className="w-1/2 sm:w-auto bg-stone-100 hover:bg-stone-200 text-stone-800 font-bold text-xs sm:text-sm px-4 py-3 rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Eye className="w-4 h-4 text-stone-600" />
                <span>Ver em Tela Cheia</span>
              </button>

              <button
                onClick={onBuyClick}
                className="w-1/2 sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs sm:text-sm px-6 py-3 rounded-xl shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer transform active:scale-95"
              >
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>GARANTIR MEU KIT</span>
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

import React from 'react';
import { REAL_SAMPLE_IMAGE, OFFER_DETAILS } from '../data';
import { Eye, Sparkles, CheckCircle2, FileText, Palette, ShieldCheck, ZoomIn } from 'lucide-react';

interface SampleShowcaseSectionProps {
  onPreviewClick: (imageUrl: string, title: string) => void;
  onBuyClick: () => void;
}

export const SampleShowcaseSection: React.FC<SampleShowcaseSectionProps> = ({
  onPreviewClick,
  onBuyClick,
}) => {
  return (
    <section className="py-16 md:py-20 bg-gradient-to-b from-stone-50 via-amber-50/30 to-stone-50 border-t border-stone-200/80 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 bg-emerald-100 border border-emerald-300 text-emerald-900 px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider mb-3 shadow-2xs">
            <Sparkles className="w-4 h-4 text-emerald-600" />
            <span>AMOSTRA REAL DO MATERIAL</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight leading-tight">
            Veja a Qualidade Real do Kit Impresso
          </h2>
          
          <p className="text-stone-600 text-base sm:text-lg font-medium mt-3">
            Tudo preparado em altíssima definição A4 (PDF), com ilustrações vivas, amigáveis e didáticas para encantar suas turmas.
          </p>
        </div>

        {/* Main Sample Image Card */}
        <div className="bg-white rounded-3xl p-4 sm:p-8 border border-stone-200/90 shadow-card relative group transition-all duration-300 hover:shadow-2xl">
          
          {/* Top Banner Tag */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-4 border-b border-stone-100">
            <div className="flex items-center gap-2 text-stone-800 font-extrabold text-sm sm:text-base">
              <span className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>Amostra Visual Completa do Kit Folclore</span>
            </div>
            
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                Formatos PDF A4
              </span>
              <span className="text-xs font-semibold text-amber-800 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                Alta Resolução (300 DPI)
              </span>
            </div>
          </div>

          {/* Interactive Image Frame */}
          <div className="relative rounded-2xl overflow-hidden bg-stone-100 border border-stone-200/80 group-hover:border-emerald-300 transition-colors">
            <img
              src={REAL_SAMPLE_IMAGE}
              alt="Amostra do Kit Folclore Brasileiro Completo — Cartazes e Atividades"
              className="w-full h-auto object-cover rounded-2xl transform transition-transform duration-700 group-hover:scale-[1.01]"
              referrerPolicy="no-referrer"
            />

            {/* Click to Zoom Overlay Button */}
            <button
              onClick={() =>
                onPreviewClick(
                  REAL_SAMPLE_IMAGE,
                  'Amostra do Kit Folclore Brasileiro Completo — Cartazes, Atividades e Guia Pedagógico'
                )
              }
              className="absolute inset-0 bg-stone-900/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer backdrop-blur-xs"
            >
              <div className="bg-white text-stone-900 font-extrabold text-sm sm:text-base px-6 py-3 rounded-2xl shadow-2xl flex items-center gap-2 transform group-hover:scale-105 transition-transform border border-stone-200">
                <ZoomIn className="w-5 h-5 text-emerald-600" />
                <span>CLIQUE PARA AMPLIAR A AMOSTRA</span>
              </div>
            </button>
          </div>

          {/* Items breakdown inside sample image */}
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 text-xs sm:text-sm font-semibold text-stone-700">
            <div className="p-3 bg-stone-50 rounded-xl border border-stone-200/70 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Cartazes dos Personagens</span>
            </div>
            <div className="p-3 bg-stone-50 rounded-xl border border-stone-200/70 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Guia Pedagógico do Professor</span>
            </div>
            <div className="p-3 bg-stone-50 rounded-xl border border-stone-200/70 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Dedoches & Palitoches</span>
            </div>
            <div className="p-3 bg-stone-50 rounded-xl border border-stone-200/70 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Painel Mural Coletivo</span>
            </div>
          </div>

          {/* Direct CTA action inside Sample Showcase */}
          <div className="mt-6 pt-6 border-t border-stone-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-xs sm:text-sm text-stone-600">
              <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
              <span>Receba todo esse acervo em PDF de forma imediata por apenas <strong>{OFFER_DETAILS.currentPrice}</strong>.</span>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              <button
                onClick={() =>
                  onPreviewClick(
                    REAL_SAMPLE_IMAGE,
                    'Amostra do Kit Folclore Brasileiro Completo — Detalhes em Alta Resolução'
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
                <span>QUERO ESTE KIT</span>
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

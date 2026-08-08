import React, { useState } from 'react';
import { HERO_IMAGE, CHARACTERS } from '../data';
import { CheckCircle2, Sparkles, Eye, Download, Shield, Printer, Star } from 'lucide-react';

interface HeroSectionProps {
  onBuyClick: () => void;
  onPreviewClick: (imageUrl: string, title: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onBuyClick,
  onPreviewClick,
}) => {
  const [selectedCharacter, setSelectedCharacter] = useState(CHARACTERS[0]);

  return (
    <section className="relative pt-8 pb-16 md:pt-12 md:pb-24 bg-gradient-to-b from-stone-50 via-emerald-50/40 to-stone-50 overflow-hidden">
      {/* Decorative background shapes inspired by Brazilian nature */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-radial from-emerald-100/50 via-transparent to-transparent pointer-events-none -z-10 blur-3xl" />
      <div className="absolute top-12 right-4 w-72 h-72 bg-amber-100/60 rounded-full blur-3xl -z-10 pointer-events-none" />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* Left Column: Headline & Value Proposition */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
            
            {/* Tag Label */}
            <div className="inline-flex items-center gap-2 bg-emerald-100/80 border border-emerald-300/80 text-emerald-800 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold tracking-wide shadow-sm mb-5">
              <span>🇧🇷</span>
              <span className="uppercase tracking-wider">MATERIAL PEDAGÓGICO DIGITAL</span>
            </div>

            {/* Main Title */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-stone-900 tracking-tight leading-[1.15] mb-4">
              KIT FOLCLORE BRASILEIRO <span className="text-emerald-700 underline decoration-amber-400 decoration-4 underline-offset-4">COMPLETO</span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl text-stone-700 font-medium leading-relaxed max-w-2xl mb-4">
              Leve os personagens e as histórias do folclore brasileiro para a sua sala de aula de forma lúdica, criativa e prática.
            </p>

            {/* Supporting phrase */}
            <p className="text-sm sm:text-base text-emerald-800 font-semibold bg-emerald-50 border border-emerald-200/80 px-4 py-2 rounded-xl mb-8 flex items-center gap-2 shadow-xs">
              <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />
              <span>Tudo pronto para você imprimir e utilizar nas suas atividades!</span>
            </p>

            {/* CTA Button */}
            <div className="w-full sm:w-auto flex flex-col items-center lg:items-start gap-3">
              <button
                onClick={onBuyClick}
                className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-lg sm:text-xl px-8 py-4 rounded-2xl shadow-cta transition-all transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-3 group cursor-pointer"
              >
                <span>QUERO MEU KIT COMPLETO</span>
                <Sparkles className="w-5 h-5 text-amber-300 group-hover:scale-125 transition-transform" />
              </button>

              {/* Informational Sub-text */}
              <p className="text-xs sm:text-sm text-stone-600 font-medium flex flex-wrap justify-center lg:justify-start items-center gap-x-2 gap-y-1">
                <span className="flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 inline" /> Acesso imediato
                </span>
                <span className="hidden sm:inline">•</span>
                <span className="flex items-center gap-1">
                  <Download className="w-4 h-4 text-emerald-600 inline" /> Arquivo digital PDF
                </span>
                <span className="hidden sm:inline">•</span>
                <span className="flex items-center gap-1">
                  <Printer className="w-4 h-4 text-emerald-600 inline" /> Pronto para imprimir
                </span>
              </p>
            </div>

            {/* Social Proof Mini Rating */}
            <div className="mt-8 pt-6 border-t border-stone-200/80 w-full flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 text-xs text-stone-600">
              <div className="flex -space-x-2 overflow-hidden">
                <img className="inline-block h-8 w-8 rounded-full ring-2 ring-white" src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&auto=format&fit=crop&q=80" alt="Professora" referrerPolicy="no-referrer" />
                <img className="inline-block h-8 w-8 rounded-full ring-2 ring-white" src="https://images.unsplash.com/photo-1580894732413-a70d22c9a171?w=100&auto=format&fit=crop&q=80" alt="Professora" referrerPolicy="no-referrer" />
                <img className="inline-block h-8 w-8 rounded-full ring-2 ring-white" src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80" alt="Professora" referrerPolicy="no-referrer" />
              </div>
              <div className="text-center sm:text-left">
                <div className="flex items-center justify-center sm:justify-start text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                  ))}
                  <span className="ml-1.5 font-bold text-stone-800">4.9/5</span>
                </div>
                <span>Mais de 1.400 professoras e educadoras já utilizaram</span>
              </div>
            </div>

          </div>

          {/* Right Column: Visual Product Mockup & Folklore Characters interactive panel */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Product Badge Overlay */}
              <div className="absolute -top-3 -left-3 z-20 bg-amber-400 text-stone-900 font-extrabold text-xs px-3.5 py-1.5 rounded-full shadow-md flex items-center gap-1.5 border border-amber-300">
                <Sparkles className="w-3.5 h-3.5 fill-stone-900" />
                <span>FORMATO PRONTO EM PDF</span>
              </div>

              {/* Main Product Image Container */}
              <div className="relative rounded-3xl overflow-hidden bg-white p-2 sm:p-3 shadow-card border border-stone-200 group">
                <img
                  src={HERO_IMAGE}
                  alt="Mockup do Kit Folclore Brasileiro Completo"
                  className="w-full h-auto rounded-2xl object-cover transform transition-transform duration-500 group-hover:scale-[1.02]"
                  referrerPolicy="no-referrer"
                />

                {/* Lightbox zoom button */}
                <button
                  onClick={() => onPreviewClick(HERO_IMAGE, 'Kit Folclore Brasileiro Completo — Amostra em Alta Resolução')}
                  className="absolute bottom-5 right-5 bg-stone-900/80 hover:bg-stone-900 text-white text-xs font-semibold px-3 py-1.5 rounded-xl backdrop-blur-md transition-all flex items-center gap-1.5 shadow-lg cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Ampliar Amostra</span>
                </button>
              </div>

              {/* Characters showcase strip */}
              <div className="mt-4 bg-white rounded-2xl p-3 shadow-soft border border-stone-200">
                <div className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-2 flex items-center justify-between">
                  <span>Personagens inclusos no kit:</span>
                  <span className="text-emerald-700 font-semibold text-[11px]">6 Lendas</span>
                </div>
                
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
                  {CHARACTERS.map((char) => (
                    <button
                      key={char.id}
                      onClick={() => setSelectedCharacter(char)}
                      className={`p-1.5 rounded-xl text-center text-xs font-bold transition-all border cursor-pointer ${
                        selectedCharacter.id === char.id
                          ? 'bg-emerald-100 border-emerald-500 text-emerald-950 shadow-xs'
                          : 'bg-stone-50 border-stone-200/80 text-stone-700 hover:bg-stone-100'
                      }`}
                    >
                      <span className="text-base block mb-0.5">{char.icon}</span>
                      <span className="truncate block text-[11px]">{char.name.split(' ')[0]}</span>
                    </button>
                  ))}
                </div>

                {/* Selected character mini preview */}
                <div className="mt-2.5 p-2.5 bg-stone-50 rounded-xl border border-stone-200 text-xs flex items-start gap-2">
                  <span className="text-xl p-1 bg-white rounded-lg shadow-xs">{selectedCharacter.icon}</span>
                  <div>
                    <div className="font-bold text-stone-900 flex items-center gap-1.5">
                      <span>{selectedCharacter.name}</span>
                      <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-semibold ${selectedCharacter.bgColor} ${selectedCharacter.color}`}>
                        {selectedCharacter.element}
                      </span>
                    </div>
                    <p className="text-stone-600 text-[11px] leading-tight mt-0.5">
                      {selectedCharacter.description}
                    </p>
                  </div>
                </div>

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

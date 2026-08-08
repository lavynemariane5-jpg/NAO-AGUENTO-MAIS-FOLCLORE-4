import React from 'react';
import { PRESENTATION_CARDS } from '../data';
import { Palette, BookOpen, Printer, Clock, Sparkles } from 'lucide-react';

export const PresentationSection: React.FC = () => {
  const getIcon = (id: string) => {
    switch (id) {
      case 'ludico':
        return <Palette className="w-6 h-6 text-emerald-600" />;
      case 'educativo':
        return <BookOpen className="w-6 h-6 text-amber-600" />;
      case 'pratico':
        return <Printer className="w-6 h-6 text-sky-600" />;
      case 'economize':
        return <Clock className="w-6 h-6 text-rose-600" />;
      default:
        return <Sparkles className="w-6 h-6 text-emerald-600" />;
    }
  };

  const getCardBg = (color: string) => {
    switch (color) {
      case 'emerald':
        return 'bg-emerald-50/80 border-emerald-200/80 text-emerald-900';
      case 'amber':
        return 'bg-amber-50/80 border-amber-200/80 text-amber-900';
      case 'sky':
        return 'bg-sky-50/80 border-sky-200/80 text-sky-900';
      case 'rose':
        return 'bg-rose-50/80 border-rose-200/80 text-rose-900';
      default:
        return 'bg-stone-50 border-stone-200 text-stone-900';
    }
  };

  return (
    <section className="py-16 bg-white border-y border-stone-200/60 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold text-emerald-700 tracking-widest uppercase bg-emerald-100/70 px-3 py-1 rounded-full border border-emerald-200">
            PRATICIDADE NA SALA DE AULA
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-stone-900 tracking-tight mt-3 mb-4 leading-snug">
            Torne suas atividades sobre o folclore brasileiro muito mais divertidas!
          </h2>
          <p className="text-base sm:text-lg text-stone-600 font-medium leading-relaxed">
            Preparamos um kit completo com materiais lúdicos para você trabalhar os principais personagens do folclore brasileiro de maneira simples, criativa e envolvente.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PRESENTATION_CARDS.map((card) => (
            <div
              key={card.id}
              className={`p-6 rounded-2xl border ${getCardBg(card.color)} shadow-soft hover:shadow-card transition-all duration-300 transform hover:-translate-y-1 flex flex-col items-start`}
            >
              <div className="w-12 h-12 rounded-xl bg-white shadow-xs flex items-center justify-center text-2xl mb-4 border border-stone-200/80">
                <span>{card.icon}</span>
              </div>
              
              <h3 className="text-lg font-bold text-stone-900 mb-2 flex items-center gap-2">
                {card.title}
              </h3>

              <p className="text-stone-600 text-sm leading-relaxed">
                {card.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

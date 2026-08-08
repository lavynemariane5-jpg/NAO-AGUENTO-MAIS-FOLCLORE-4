import React from 'react';
import { BENEFITS } from '../data';
import { Heart, Theater, BookOpen, Flag, Palette, Clock } from 'lucide-react';

export const BenefitsSection: React.FC = () => {
  const getIcon = (id: string) => {
    switch (id) {
      case 'curiosidade':
        return <Heart className="w-6 h-6 text-red-600" />;
      case 'imaginacao':
        return <Theater className="w-6 h-6 text-purple-600" />;
      case 'contacao':
        return <BookOpen className="w-6 h-6 text-blue-600" />;
      case 'valorizacao':
        return <Flag className="w-6 h-6 text-emerald-600" />;
      case 'diversao':
        return <Palette className="w-6 h-6 text-amber-600" />;
      case 'planejamento':
        return <Clock className="w-6 h-6 text-teal-600" />;
      default:
        return <Heart className="w-6 h-6 text-emerald-600" />;
    }
  };

  return (
    <section className="py-16 md:py-20 bg-white border-y border-stone-200/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-bold text-amber-800 bg-amber-100 border border-amber-300 px-3.5 py-1 rounded-full uppercase tracking-wider">
            VALOR PEDAGÓGICO & TRANSFORMADOR
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-stone-900 tracking-tight mt-3 leading-tight">
            Mais do que atividades: uma experiência com a cultura brasileira.
          </h2>
          <p className="text-stone-600 text-base sm:text-lg font-medium mt-3">
            O material foi desenhado para criar laços afetivos e memórias marcantes durante as comemorações do folclore nas escolas.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {BENEFITS.map((benefit) => (
            <div
              key={benefit.id}
              className={`p-6 sm:p-7 rounded-2xl border ${benefit.color} shadow-xs hover:shadow-card transition-all duration-300 transform hover:-translate-y-1 flex flex-col justify-between`}
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-white shadow-xs flex items-center justify-center text-2xl mb-4 border border-stone-200/60">
                  <span>{benefit.icon}</span>
                </div>
                
                <h3 className="text-lg font-bold text-stone-900 mb-2 leading-snug">
                  {benefit.title}
                </h3>

                <p className="text-stone-600 text-sm leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

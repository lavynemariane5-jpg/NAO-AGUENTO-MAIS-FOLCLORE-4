import React from 'react';
import { CONTENT_CARDS } from '../data';
import { Eye, Check, Sparkles, Layers } from 'lucide-react';

interface ContentSectionProps {
  onPreviewClick: (imageUrl: string, title: string) => void;
  onBuyClick: () => void;
}

export const ContentSection: React.FC<ContentSectionProps> = ({
  onPreviewClick,
  onBuyClick,
}) => {
  return (
    <section className="py-16 md:py-24 bg-stone-50 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 bg-amber-100 border border-amber-300 text-amber-900 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-4 h-4 text-amber-600" />
            <span>CONTEÚDO COMPLETO & PRONTO PARA USO</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight leading-tight">
            Olha tudo o que vem dentro do seu Kit!
          </h2>
          <p className="text-stone-600 text-base sm:text-lg font-medium mt-3">
            Materiais pedagógicos ilustrados criados especialmente para enriquecer sua sala de aula e economizar horas do seu tempo.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {CONTENT_CARDS.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200/90 shadow-card hover:shadow-lg transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Badge Header */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-extrabold text-emerald-800 bg-emerald-100/80 px-3 py-1 rounded-full border border-emerald-200">
                    {item.badge}
                  </span>
                  <span className="text-xs text-stone-600 font-semibold flex items-center gap-1">
                    <Layers className="w-3.5 h-3.5 text-stone-600" />
                    Formatos PDF
                  </span>
                </div>

                {/* Title & Description */}
                <h3 className="text-xl sm:text-2xl font-extrabold text-stone-900 mb-3 group-hover:text-emerald-700 transition-colors">
                  {item.title}
                </h3>
                <p className="text-stone-600 text-sm sm:text-base leading-relaxed mb-4">
                  {item.description}
                </p>

                {/* Sub-items if present (e.g. Panels characters list) */}
                {item.items && (
                  <div className="mb-6 bg-stone-50 rounded-2xl p-4 border border-stone-200/80">
                    <span className="text-xs font-bold text-stone-700 block uppercase tracking-wider mb-2">
                      Personagens Inclusos nos Painéis:
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {item.items.map((charName) => (
                        <div key={charName} className="flex items-center gap-1.5 text-xs font-bold text-emerald-900 bg-white px-2.5 py-1.5 rounded-xl border border-stone-200 shadow-2xs">
                          <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span>{charName}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Image Mockup Thumbnail */}
              <div className="mt-4 relative rounded-2xl overflow-hidden border border-stone-200 bg-stone-100">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-48 sm:h-56 object-cover object-center transform transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                
                <div className="absolute inset-0 bg-stone-900/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <button
                    onClick={() => onPreviewClick(item.image, `${item.title} — Visualização do Material`)}
                    className="bg-white/95 text-stone-900 hover:bg-emerald-600 hover:text-white font-bold text-xs px-4 py-2 rounded-xl shadow-lg transition-all flex items-center gap-2 cursor-pointer"
                  >
                    <Eye className="w-4 h-4" />
                    <span>Clique para Ampliar Amostra</span>
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Bottom Banner inside Section */}
        <div className="mt-12 bg-emerald-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <h4 className="text-xl sm:text-2xl font-extrabold text-amber-300">
              Quer receber todos esses arquivos organizados na sua caixa de entrada agora?
            </h4>
            <p className="text-emerald-100 text-sm sm:text-base mt-1">
              Garanta seu kit com o desconto especial de lançamento e tenha acesso imediato aos PDFs.
            </p>
          </div>
          <button
            onClick={onBuyClick}
            className="shrink-0 bg-amber-400 hover:bg-amber-300 text-emerald-950 font-extrabold text-base px-6 py-3.5 rounded-xl shadow-md transition-transform transform hover:scale-105 active:scale-95 cursor-pointer"
          >
            QUERO GARANTIR MEU KIT
          </button>
        </div>

      </div>
    </section>
  );
};

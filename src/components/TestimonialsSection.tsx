import React from 'react';
import { TESTIMONIALS } from '../data';
import { Star, CheckCircle, Heart, Quote } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-stone-50 border-b border-stone-200/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold text-emerald-800 bg-emerald-100/80 border border-emerald-200 px-3.5 py-1 rounded-full uppercase tracking-wider">
            DEPOIMENTOS DE EDUCADORAS
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight mt-3 leading-snug">
            Quem já recebeu, aprovou! 💚
          </h2>
          <p className="text-stone-600 text-base sm:text-lg font-medium mt-2">
            Veja a opinião de professoras e pedagogas que já transformaram suas aulas com nosso kit folclórico.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {TESTIMONIALS.map((review) => (
            <div
              key={review.id}
              className="bg-white rounded-3xl p-6 sm:p-7 border border-stone-200/90 shadow-card flex flex-col justify-between relative hover:border-emerald-300 transition-colors"
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-stone-200 pointer-events-none" />

              <div>
                {/* Rating Stars */}
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                  <span className="text-xs font-bold text-stone-600 ml-1">5.0</span>
                </div>

                {/* Comment */}
                <p className="text-stone-700 text-sm sm:text-base leading-relaxed italic mb-6">
                  “{review.comment}”
                </p>
              </div>

              {/* Author info */}
              <div className="flex items-center gap-3 pt-4 border-t border-stone-100">
                <img
                  src={review.avatar}
                  alt={review.name}
                  className="w-12 h-12 rounded-full object-cover ring-2 ring-emerald-500/20"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <div className="flex items-center gap-1.5">
                    <h4 className="font-bold text-stone-900 text-sm">{review.name}</h4>
                    {review.verified && (
                      <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded-full border border-emerald-200">
                        <CheckCircle className="w-3 h-3 text-emerald-600" />
                        Compra Verificada
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-stone-500 font-medium">
                    {review.role} {review.city ? `• ${review.city}` : ''}
                  </p>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

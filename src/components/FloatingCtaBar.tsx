import React, { useState, useEffect } from 'react';
import { Sparkles, ShoppingBag } from 'lucide-react';
import { OFFER_DETAILS } from '../data';

interface FloatingCtaBarProps {
  onBuyClick: () => void;
}

export const FloatingCtaBar: React.FC<FloatingCtaBarProps> = ({ onBuyClick }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show floating CTA after scrolling 400px
      if (window.scrollY > 400) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-stone-900/95 backdrop-blur-md text-white border-t border-emerald-500/30 p-3 sm:py-3.5 sm:px-6 shadow-2xl animate-slideUp transition-all">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-3">
        
        {/* Price callout */}
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0 font-bold shadow-xs">
            <ShoppingBag className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-1.5 text-xs">
              <span className="font-extrabold text-white text-sm sm:text-base">
                {OFFER_DETAILS.currentPrice}
              </span>
              <span className="text-stone-400 line-through text-[11px]">
                {OFFER_DETAILS.regularPrice}
              </span>
              <span className="bg-red-600 text-white text-[10px] font-extrabold px-1.5 py-0.2 rounded-md">
                {OFFER_DETAILS.discountPercentage}
              </span>
            </div>
            <span className="text-[11px] text-emerald-300 font-medium hidden xs:block">
              Kit Completo + 3 Bônus Exclusivos
            </span>
          </div>
        </div>

        {/* CTA Button */}
        <button
          onClick={onBuyClick}
          className="bg-emerald-500 hover:bg-emerald-600 text-stone-950 font-extrabold text-xs sm:text-sm px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl shadow-cta transition-transform transform active:scale-95 flex items-center gap-1.5 cursor-pointer shrink-0"
        >
          <span>GARANTIR KIT</span>
          <Sparkles className="w-4 h-4 fill-stone-950" />
        </button>

      </div>
    </div>
  );
};

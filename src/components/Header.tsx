import React from 'react';
import { Sparkles, ShieldCheck, Download } from 'lucide-react';
import { OFFER_DETAILS } from '../data';

interface HeaderProps {
  onBuyClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onBuyClick }) => {
  return (
    <header className="sticky top-0 z-40 bg-emerald-900 text-emerald-50 text-xs sm:text-sm py-2.5 px-4 shadow-md transition-all">
      <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 font-medium">
          <span className="inline-flex items-center justify-center bg-amber-400 text-emerald-950 px-2 py-0.5 rounded-full text-[11px] font-bold tracking-wider uppercase animate-pulse">
            ⚡ OFERTA LIMITADA
          </span>
          <span className="hidden xs:inline">Material Digital Pedagógico • </span>
          <span>Desconto de {OFFER_DETAILS.discountPercentage} liberado hoje!</span>
        </div>

        <div className="flex items-center gap-4 text-[12px] font-semibold">
          <div className="hidden md:flex items-center gap-1.5 text-emerald-200">
            <Download className="w-3.5 h-3.5" />
            <span>Acesso Imediato</span>
          </div>
          <div className="hidden sm:flex items-center gap-1.5 text-emerald-200">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Compra 100% Segura</span>
          </div>
          <button
            onClick={onBuyClick}
            className="bg-amber-400 hover:bg-amber-300 text-emerald-950 font-bold px-3 py-1 rounded-md transition-all transform hover:scale-105 active:scale-95 shadow-sm text-xs flex items-center gap-1 cursor-pointer"
          >
            <span>Aproveitar {OFFER_DETAILS.currentPrice}</span>
            <Sparkles className="w-3 h-3 fill-emerald-950" />
          </button>
        </div>
      </div>
    </header>
  );
};

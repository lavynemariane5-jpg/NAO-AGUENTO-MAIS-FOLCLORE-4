import React from 'react';
import { Heart, Shield } from 'lucide-react';

interface FooterProps {
  onOpenPolicy: (type: 'terms' | 'privacy' | 'support') => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenPolicy }) => {
  return (
    <footer className="bg-stone-950 text-stone-400 py-12 border-t border-stone-800 text-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Brand info */}
        <div className="text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2 text-stone-100 font-extrabold text-lg">
            <span>🇧🇷 Kit Folclore Brasileiro Completo</span>
          </div>
          <p className="text-xs text-stone-500 mt-1 italic">
            “Material digital pedagógico.”
          </p>
        </div>

        {/* Links */}
        <div className="flex flex-wrap justify-center items-center gap-6 text-xs font-semibold text-stone-300">
          <button
            onClick={() => onOpenPolicy('terms')}
            className="hover:text-amber-400 transition-colors cursor-pointer"
          >
            Termos de Uso
          </button>
          <span>•</span>
          <button
            onClick={() => onOpenPolicy('privacy')}
            className="hover:text-amber-400 transition-colors cursor-pointer"
          >
            Política de Privacidade
          </button>
          <span>•</span>
          <button
            onClick={() => onOpenPolicy('support')}
            className="hover:text-amber-400 transition-colors cursor-pointer"
          >
            Suporte Pedagógico
          </button>
        </div>

        {/* Copyright notice */}
        <div className="text-center md:text-right text-xs text-stone-500">
          <p>© 2026 — Todos os direitos reservados.</p>
          <p className="text-[11px] text-stone-600 mt-0.5">
            Desenvolvido com carinho para professores de todo o Brasil.
          </p>
        </div>

      </div>
    </footer>
  );
};

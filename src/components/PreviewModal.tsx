import React from 'react';
import { X, Download, ZoomIn } from 'lucide-react';

interface PreviewModalProps {
  isOpen: boolean;
  imageUrl: string | null;
  title: string | null;
  onClose: () => void;
  onBuyClick: () => void;
}

export const PreviewModal: React.FC<PreviewModalProps> = ({
  isOpen,
  imageUrl,
  title,
  onClose,
  onBuyClick,
}) => {
  if (!isOpen || !imageUrl) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/80 backdrop-blur-sm animate-fadeIn">
      <div
        className="relative bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-hidden shadow-2xl border border-stone-200 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="p-4 sm:p-5 border-b border-stone-200 flex items-center justify-between bg-stone-50">
          <div className="flex items-center gap-2">
            <ZoomIn className="w-5 h-5 text-emerald-600" />
            <h3 className="font-extrabold text-stone-900 text-sm sm:text-base truncate">
              {title || 'Amostra do Material Pedagógico'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-stone-200 hover:bg-stone-300 text-stone-700 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Image Body */}
        <div className="p-4 overflow-y-auto flex items-center justify-center bg-stone-100 flex-1">
          <img
            src={imageUrl}
            alt={title || 'Visualização do Kit'}
            className="max-h-[60vh] w-auto object-contain rounded-2xl shadow-md border border-stone-200"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Modal Footer CTA */}
        <div className="p-4 bg-white border-t border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <div className="text-xs text-stone-600 font-semibold">
            <span>✨ Imprima e aplique com seus alunos hoje mesmo!</span>
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="flex-1 sm:flex-none px-4 py-2 text-stone-600 hover:text-stone-900 font-bold text-xs rounded-xl border border-stone-300 transition-colors"
            >
              Fechar
            </button>
            <button
              onClick={() => {
                onClose();
                onBuyClick();
              }}
              className="flex-1 sm:flex-none px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs rounded-xl shadow-md transition-transform active:scale-95 flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>ADQUIRIR KIT COMPLETO</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

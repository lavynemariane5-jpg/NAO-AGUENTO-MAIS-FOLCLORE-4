import React, { useState } from 'react';
import { X, CheckCircle2, ShieldCheck, QrCode, CreditCard, Lock, Sparkles, Copy, Check } from 'lucide-react';
import { OFFER_DETAILS } from '../data';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({ isOpen, onClose }) => {
  const [paymentMethod, setPaymentMethod] = useState<'pix' | 'card'>('pix');
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const fakePixKey = '00020126580014BR.GOV.BCB.PIX0136kit-folclore-brasileiro-2026520400005303986540537.005802BR5925KIT FOLCLORE PEDAGOGICO6009SAO PAULO62070503***6304E8A2';

  const handleCopyPix = () => {
    navigator.clipboard.writeText(fakePixKey);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsSuccess(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/80 backdrop-blur-sm animate-fadeIn">
      <div
        className="relative bg-white rounded-3xl max-w-lg w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-stone-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 border-b border-stone-200 flex items-center justify-between bg-emerald-900 text-white rounded-t-3xl">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-amber-400" />
            <h3 className="font-extrabold text-sm sm:text-base">
              Checkout Seguro • Acesso Imediato
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-emerald-800 hover:bg-emerald-700 text-emerald-100 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {isSuccess ? (
          /* SUCCESS / INSTANT ACCESS VIEW */
          <div className="p-6 text-center">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-emerald-300">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full uppercase tracking-wider">
              PAGAMENTO CONFIRMADO! 🎉
            </span>

            <h3 className="text-2xl font-black text-stone-900 mt-2 mb-2">
              Seu acesso já foi liberado!
            </h3>

            <p className="text-stone-600 text-sm leading-relaxed mb-6">
              Enviamos um e-mail para <strong className="text-stone-900">{email || 'seu e-mail'}</strong> com o link direto de download de todos os PDFs do <strong>Kit Folclore Brasileiro Completo</strong> + Bônus!
            </p>

            <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200 text-left mb-6 space-y-2 text-xs">
              <p className="font-bold text-emerald-950 text-sm">Resumo do Pedido:</p>
              <p>✓ Kit Folclore Completo (PDFs em alta resolução)</p>
              <p>✓ +5 Máscaras do Folclore</p>
              <p>✓ Luvas de Contação de Histórias</p>
              <p>✓ Palitoches para Teatrinho</p>
            </div>

            <button
              onClick={() => {
                alert('Iniciando download simulado do arquivo ZIP com todos os PDFs do Kit!');
                setIsSuccess(false);
                onClose();
              }}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold py-3.5 px-6 rounded-2xl shadow-lg transition-transform active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>BAIXAR ARQUIVOS AGORA (PDF)</span>
            </button>
          </div>
        ) : (
          /* CHECKOUT FORM VIEW */
          <div className="p-6">
            
            {/* Order Summary Box */}
            <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200 mb-6">
              <div className="flex items-center justify-between text-xs text-stone-500 mb-1">
                <span>Produto Digital:</span>
                <span className="font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-md">{OFFER_DETAILS.discountPercentage}</span>
              </div>
              
              <div className="flex items-center justify-between font-extrabold text-stone-900 text-base">
                <span>Kit Folclore Brasileiro Completo</span>
                <span className="text-emerald-700 text-xl">{OFFER_DETAILS.currentPrice}</span>
              </div>

              <div className="text-[11px] text-stone-500 mt-1 border-t border-stone-200/80 pt-2 flex items-center justify-between">
                <span>Incluso: Todos os Painéis + Alfabeto + 3 Bônus</span>
                <span>ou {OFFER_DETAILS.installments}</span>
              </div>
            </div>

            <form onSubmit={handleSubmitOrder} className="space-y-4">
              
              {/* Customer details */}
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">
                  Seu Nome Completo
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ex: Prof.ª Maria Silva"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">
                  Seu Melhor E-mail (Para receber os PDFs)
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="seu.email@exemplo.com"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              {/* Payment selector */}
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-2">
                  Forma de Pagamento
                </label>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('pix')}
                    className={`p-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                      paymentMethod === 'pix'
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-950 shadow-xs'
                        : 'border-stone-200 bg-white text-stone-600 hover:bg-stone-50'
                    }`}
                  >
                    <QrCode className="w-4 h-4 text-emerald-600" />
                    <span>Pix (Instantâneo)</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`p-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                      paymentMethod === 'card'
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-950 shadow-xs'
                        : 'border-stone-200 bg-white text-stone-600 hover:bg-stone-50'
                    }`}
                  >
                    <CreditCard className="w-4 h-4 text-blue-600" />
                    <span>Cartão de Crédito</span>
                  </button>
                </div>
              </div>

              {/* Pix Option details */}
              {paymentMethod === 'pix' ? (
                <div className="p-4 bg-emerald-50/80 rounded-2xl border border-emerald-200 text-center space-y-3">
                  <span className="text-xs font-bold text-emerald-900 block">
                    ⚡ Liberação Instantânea via Pix
                  </span>

                  <div className="bg-white p-3 rounded-xl border border-emerald-200 inline-block shadow-xs">
                    <img
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(fakePixKey)}`}
                      alt="Pix QR Code"
                      className="w-32 h-32 mx-auto"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  <div className="flex items-center gap-1.5">
                    <input
                      type="text"
                      readOnly
                      value={fakePixKey}
                      className="w-full text-[11px] p-2 bg-white rounded-lg border border-stone-200 font-mono text-stone-600 truncate"
                    />
                    <button
                      type="button"
                      onClick={handleCopyPix}
                      className="shrink-0 bg-emerald-600 hover:bg-emerald-700 text-white p-2 rounded-lg text-xs font-bold flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      <span>{copied ? 'Copiado!' : 'Copiar'}</span>
                    </button>
                  </div>
                </div>
              ) : (
                /* Card inputs simulation */
                <div className="space-y-2.5 p-3.5 bg-stone-50 rounded-2xl border border-stone-200">
                  <input
                    type="text"
                    placeholder="Número do Cartão"
                    className="w-full px-3 py-2 rounded-lg border border-stone-300 text-xs bg-white"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      placeholder="MM/AA"
                      className="w-full px-3 py-2 rounded-lg border border-stone-300 text-xs bg-white"
                    />
                    <input
                      type="text"
                      placeholder="CVC"
                      className="w-full px-3 py-2 rounded-lg border border-stone-300 text-xs bg-white"
                    />
                  </div>
                </div>
              )}

              {/* Submit CTA Button */}
              <button
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold py-4 px-6 rounded-2xl shadow-lg transition-transform active:scale-95 flex items-center justify-center gap-2 cursor-pointer mt-4"
              >
                <span>CONCLUIR PEDIDO — {OFFER_DETAILS.currentPrice}</span>
                <Sparkles className="w-4 h-4 text-amber-300" />
              </button>

              <div className="text-center text-[11px] text-stone-500 font-medium flex items-center justify-center gap-1 pt-1">
                <Lock className="w-3 h-3 text-emerald-600" />
                <span>Seus dados estão protegidos com criptografia SSL 256-bit</span>
              </div>

            </form>

          </div>
        )}

      </div>
    </div>
  );
};

import React from 'react';
import { X, ShieldCheck, Mail, Send } from 'lucide-react';

interface PolicyModalProps {
  type: 'terms' | 'privacy' | 'support' | null;
  onClose: () => void;
}

export const PolicyModal: React.FC<PolicyModalProps> = ({ type, onClose }) => {
  if (!type) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/80 backdrop-blur-sm animate-fadeIn">
      <div
        className="relative bg-white rounded-3xl max-w-2xl w-full max-h-[85vh] overflow-hidden shadow-2xl border border-stone-200 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="p-5 border-b border-stone-200 flex items-center justify-between bg-stone-50">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-600" />
            <h3 className="font-extrabold text-stone-900 text-base">
              {type === 'terms' && 'Termos de Uso do Material Pedagógico'}
              {type === 'privacy' && 'Política de Privacidade'}
              {type === 'support' && 'Suporte & Atendimento ao Professor'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-stone-200 hover:bg-stone-300 text-stone-700 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Content Body */}
        <div className="p-6 overflow-y-auto text-stone-700 text-sm leading-relaxed space-y-4">
          {type === 'terms' && (
            <>
              <p>
                <strong>1. Licença de Uso Pessoal:</strong> Ao adquirir o <strong>Kit Folclore Brasileiro Completo</strong>, você recebe uma licença de uso pessoal e intransferível para utilizar os arquivos digitais em suas atividades na sala de aula, decoração de murais escolares e projetos pedagógicos da sua instituição.
              </p>
              <p>
                <strong>2. Proibição de Redistribuição:</strong> É estritamente proibida a comercialização, doação, upload em sites de terceiros ou distribuição não autorizada dos arquivos PDF em grupos de WhatsApp, Telegram, Facebook ou redes sociais.
              </p>
              <p>
                <strong>3. Direitos Autorais:</strong> Todas as ilustrações, layouts e composições visuais do kit são protegidas por direitos autorais pedagógicos.
              </p>
            </>
          )}

          {type === 'privacy' && (
            <>
              <p>
                <strong>1. Criptografia de Dados:</strong> Suas informações pessoais (nome e endereço de e-mail) fornecidas no momento do acesso são utilizadas exclusivamente para o envio do link de download e confirmação do pedido.
              </p>
              <p>
                <strong>2. Segurança do Pagamento:</strong> Não armazenamos dados bancários ou de cartão de crédito. Todas as transações são processadas com tecnologia de criptografia SSL de 256 bits.
              </p>
              <p>
                <strong>3. Não Envio de Spam:</strong> Respeitamos sua caixa de entrada. Você receberá apenas os arquivos do kit e atualizações pedagógicas relevantes do produto.
              </p>
            </>
          )}

          {type === 'support' && (
            <div className="space-y-4">
              <p className="text-stone-600">
                Precisa de ajuda para baixar seus PDFs, tirar dúvidas sobre impressão ou suporte para suas atividades? Nossa equipe responde em poucas horas!
              </p>

              <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200 space-y-2">
                <div className="flex items-center gap-2 font-bold text-emerald-900">
                  <Mail className="w-4 h-4 text-emerald-600" />
                  <span>E-mail de Suporte Pedagógico:</span>
                </div>
                <p className="font-mono text-xs bg-white p-2 rounded-lg border border-emerald-200 text-stone-800">
                  suporte@kitfolclorepedagogico.com.br
                </p>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  alert('Sua mensagem de suporte foi enviada com sucesso! Responderemos em breve.');
                  onClose();
                }}
                className="space-y-3 pt-2"
              >
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    Sua mensagem para nossa equipe:
                  </label>
                  <textarea
                    required
                    rows={3}
                    placeholder="Escreva sua dúvida ou solicitação aqui..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs py-3 rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Enviar Mensagem ao Suporte</span>
                </button>
              </form>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-stone-50 border-t border-stone-200 text-right">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-stone-900 hover:bg-stone-800 text-white font-bold text-xs rounded-xl transition-colors cursor-pointer"
          >
            Entendido
          </button>
        </div>

      </div>
    </div>
  );
};

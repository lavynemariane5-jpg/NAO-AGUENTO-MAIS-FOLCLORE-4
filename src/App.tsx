import React, { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PresentationSection } from './components/PresentationSection';
import { SampleShowcaseSection } from './components/SampleShowcaseSection';
import { AlphabetSection } from './components/AlphabetSection';
import { ContentSection } from './components/ContentSection';
import { BenefitsSection } from './components/BenefitsSection';
import { BonusSection } from './components/BonusSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { OfferSection } from './components/OfferSection';
import { GuaranteeSection } from './components/GuaranteeSection';
import { FaqSection } from './components/FaqSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { Footer } from './components/Footer';
import { FloatingCtaBar } from './components/FloatingCtaBar';
import { PreviewModal } from './components/PreviewModal';
import { CheckoutModal } from './components/CheckoutModal';
import { PolicyModal } from './components/PolicyModal';

import { OFFER_DETAILS } from './data';

export default function App() {
  // Modal State Handling
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [previewData, setPreviewData] = useState<{ url: string | null; title: string | null }>({
    url: null,
    title: null,
  });
  const [activePolicy, setActivePolicy] = useState<'terms' | 'privacy' | 'support' | null>(null);

  // Handlers
  const handleOpenBuyModal = () => {
    window.open(OFFER_DETAILS.checkoutUrl, '_blank') || (window.location.href = OFFER_DETAILS.checkoutUrl);
  };

  const handleOpenPreview = (imageUrl: string, title: string) => {
    setPreviewData({ url: imageUrl, title });
  };

  const handleClosePreview = () => {
    setPreviewData({ url: null, title: null });
  };

  const handleOpenPolicy = (type: 'terms' | 'privacy' | 'support') => {
    setActivePolicy(type);
  };

  const handleClosePolicy = () => {
    setActivePolicy(null);
  };

  return (
    <div className="min-h-screen bg-stone-50 text-stone-800 font-body antialiased flex flex-col selection:bg-emerald-200 selection:text-emerald-900">
      
      {/* Announcement Header */}
      <Header onBuyClick={handleOpenBuyModal} />

      {/* Main Sales Funnel Page */}
      <main className="flex-1">
        {/* 1. HERO - PRIMEIRA DOBRA */}
        <HeroSection
          onBuyClick={handleOpenBuyModal}
          onPreviewClick={handleOpenPreview}
        />

        {/* 2. PRIMEIRA SEÇÃO - APRESENTAÇÃO */}
        <PresentationSection />

        {/* 2.5 SEÇÃO DE AMOSTRA REAL DO MATERIAL */}
        <SampleShowcaseSection
          onPreviewClick={handleOpenPreview}
          onBuyClick={handleOpenBuyModal}
        />

        {/* 2.6 SEÇÃO DO ALFABETO ILUSTRADO */}
        <AlphabetSection
          onPreviewClick={handleOpenPreview}
          onBuyClick={handleOpenBuyModal}
        />

        {/* 3. O QUE VOCÊ VAI RECEBER */}
        <ContentSection
          onPreviewClick={handleOpenPreview}
          onBuyClick={handleOpenBuyModal}
        />

        {/* 4. SEÇÃO DE BENEFÍCIOS */}
        <BenefitsSection />

        {/* 5. BÔNUS EXCLUSIVOS */}
        <BonusSection
          onPreviewClick={handleOpenPreview}
          onBuyClick={handleOpenBuyModal}
        />

        {/* 6. DEPOIMENTOS */}
        <TestimonialsSection />

        {/* 7. OFERTA */}
        <OfferSection onBuyClick={handleOpenBuyModal} />

        {/* 8. GARANTIA */}
        <GuaranteeSection />

        {/* 9. DÚVIDAS FREQUENTES */}
        <FaqSection onSupportClick={() => handleOpenPolicy('support')} />

        {/* 10. CTA FINAL */}
        <FinalCtaSection onBuyClick={handleOpenBuyModal} />
      </main>

      {/* 11. RODAPÉ */}
      <Footer onOpenPolicy={handleOpenPolicy} />

      {/* Floating CTA Bar for smooth conversions on mobile & desktop */}
      <FloatingCtaBar onBuyClick={handleOpenBuyModal} />

      {/* Interactive Modals */}
      <PreviewModal
        isOpen={!!previewData.url}
        imageUrl={previewData.url}
        title={previewData.title}
        onClose={handleClosePreview}
        onBuyClick={handleOpenBuyModal}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
      />

      <PolicyModal
        type={activePolicy}
        onClose={handleClosePolicy}
      />

    </div>
  );
}

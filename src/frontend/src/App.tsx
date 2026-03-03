import { AdminPage } from "@/components/sections/AdminPage";
import { ContactFormSection } from "@/components/sections/ContactFormSection";
import { ContractCompareSection } from "@/components/sections/ContractCompareSection";
import { FloatingKakao } from "@/components/sections/FloatingKakao";
import { Footer } from "@/components/sections/Footer";
import { Header } from "@/components/sections/Header";
import { HeroSection } from "@/components/sections/HeroSection";
import { PartnersSection } from "@/components/sections/PartnersSection";
import { PriceCompareSection } from "@/components/sections/PriceCompareSection";
import { QuoteFormSection } from "@/components/sections/QuoteFormSection";
import { ReasonsSection } from "@/components/sections/ReasonsSection";
import { Toaster } from "@/components/ui/sonner";
import { useState } from "react";

const isAdminRoute = window.location.pathname === "/admin";

export default function App() {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);

  const openQuoteModal = () => setQuoteModalOpen(true);

  if (isAdminRoute) {
    return (
      <>
        <AdminPage />
        <Toaster richColors position="top-center" />
      </>
    );
  }

  return (
    <div className="min-h-screen">
      <Header onOpenQuoteModal={openQuoteModal} />
      <main>
        <HeroSection onOpenQuoteModal={openQuoteModal} />
        <PriceCompareSection />
        <ContractCompareSection />
        <ReasonsSection />
        <PartnersSection />
        <ContactFormSection />
      </main>
      <Footer />
      <FloatingKakao />
      <Toaster richColors position="top-center" />

      {/* Quote Form Modal */}
      <QuoteFormSection
        isOpen={quoteModalOpen}
        onClose={() => setQuoteModalOpen(false)}
      />
    </div>
  );
}

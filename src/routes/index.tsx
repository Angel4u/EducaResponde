import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/landing/Navbar";
import { Hero } from "@/components/landing/Hero";
import { TrustBadges } from "@/components/landing/TrustBadges";
import { Services } from "@/components/landing/Services";
import { Projects } from "@/components/landing/Projects";
import { Methodology } from "@/components/landing/Methodology";
import { About } from "@/components/landing/About";
import { Contact } from "@/components/landing/Contact";
import { Footer } from "@/components/landing/Footer";
import { WhatsAppFAB } from "@/components/landing/WhatsAppFAB";
import {
  LegalModal,
  CookieConsentBanner,
  type LegalDocType,
} from "@/components/landing/LegalModals";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const [legalDoc, setLegalDoc] = useState<LegalDocType>(null);

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <TrustBadges />
        <Services />
        <Projects />
        <Methodology />
        <About />
        <Contact />
      </main>
      <Footer onOpenLegal={setLegalDoc} />
      <CookieConsentBanner onOpenLegal={setLegalDoc} />
      <LegalModal activeDoc={legalDoc} onClose={() => setLegalDoc(null)} />
      <WhatsAppFAB />
    </div>
  );
}

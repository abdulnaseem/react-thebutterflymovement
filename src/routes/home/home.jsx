import SEO from "../../components/SEO";
import ContactSection from "./sections/ContactSection";
import FounderSection from "./sections/FounderSection";
import Hero from "./sections/Hero";
import NameSection from "./sections/NameSection";
import PartnersSection from "./sections/PartnersSection";
import ProgrammesSection from "./sections/ProgrammesSection";
import SessionsSection from "./sections/SessionsSection";

export default function Home() {
  return (
    <>
      <SEO
        title="The Butterfly Movement | Youth Sport, Mentoring & Education"
        description="The Butterfly Movement supports young people through sport, mentoring and education. Our Brawlers Boxing programme helps children build confidence, discipline and resilience."
        path="/"
        schema={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "The Butterfly Movement",
          url: "https://www.thebutterflymovement.health",
          logo: "https://www.thebutterflymovement.health/logo.png",
        }}
      />

      <main className="tbm-site pt-[var(--tbm-header-height)]">
        <Hero />
        <ProgrammesSection />
        <SessionsSection />
        <NameSection />
        <FounderSection />
        <PartnersSection />
        <ContactSection />
      </main>
    </>
  );
}

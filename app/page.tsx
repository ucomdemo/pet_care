import { BookingSection } from "@/components/booking-section";
import { HeroSection } from "@/components/hero-section";
import {
  Footer,
  Header,
  HighlightsSection,
  LocationSection,
  PricingSection,
  ProcessSection,
  ReviewsSection,
  ServicesSection,
} from "@/components/site-sections";

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="top">
        <HeroSection />
        <HighlightsSection />
        <ServicesSection />
        <PricingSection />
        <ProcessSection />
        <ReviewsSection />
        <LocationSection />
        <BookingSection />
      </main>
      <Footer />
    </>
  );
}

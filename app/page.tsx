import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { ConversionShell } from "@/components/layout/conversion-shell";
import { CampusExperience } from "@/components/sections/campus-experience";
import { EngagementSection } from "@/components/sections/engagement-section";
import { FacultySection } from "@/components/sections/faculty-section";
import { FaqSection } from "@/components/sections/faq-section";
import { FinalCta } from "@/components/sections/final-cta";
import { HeroSection } from "@/components/sections/hero-section";
import { PlacementSection } from "@/components/sections/placement-section";
import { ProgramsSection } from "@/components/sections/programs-section";
import { ScholarshipsSection } from "@/components/sections/scholarships-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { WhyChooseUs } from "@/components/sections/why-choose-us";
import { TrustMetrics } from "@/components/sections/trust-metrics";
import { AlumniSection } from "@/components/sections/alumni-section";
import { AccreditationSection } from "@/components/sections/accreditation-section";
import { StudentLifeSection } from "@/components/sections/student-life-section";
import { EventsSection } from "@/components/sections/events-section";
import { VisitCta } from "@/components/sections/visit-cta";
import { ConversionCta } from "@/components/sections/conversion-cta";

export default function Home() {
  return (
    <ConversionShell>
      <Navbar />
      <main className="max-md:pb-[76px]">
        <HeroSection />
        <TrustMetrics />
        <ProgramsSection />
        <PlacementSection />
        <WhyChooseUs />
        <TestimonialsSection />
        <AlumniSection />
        <CampusExperience />
        <FacultySection />
        <StudentLifeSection />
        <EventsSection />
        <AccreditationSection />
        <ScholarshipsSection />
        <EngagementSection />
        <FaqSection />
        <VisitCta />
        <FinalCta />
        <ConversionCta />
      </main>
      <Footer />
    </ConversionShell>
  );
}

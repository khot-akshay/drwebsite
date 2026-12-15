import Hero from "@/components/Hero";
import SkinConcerns from "@/components/SkinConcerns";
import SkinHairConcerns from "@/components/SkinHairConcerns";
import TreatmentsSection from "@/components/TreatmentsSection";
import StatisticsSection from "@/components/StatisticsSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import AboutSection from "@/components/AboutSection";
import FAQSection from "@/src/components/FAQSection";
import ContactSection from "@/src/components/ContactSection";
import TestimonialsSection from "@/src/components/TestimonialsSection";
import { Stethoscope, ShieldCheck, Sparkles } from "lucide-react";

const highlights = [
  {
    icon: Stethoscope,
    title: "Expert Care",
    description: "Experienced dermatologists dedicated to your skin health.",
  },
  {
    icon: ShieldCheck,
    title: "Trusted Practice",
    description: "Evidence-based treatments in a safe, welcoming environment.",
  },
  {
    icon: Sparkles,
    title: "Personalized Plans",
    description: "Tailored skincare solutions for every skin type.",
  },
];

export default function Home() {
  return (
    <div className="bg-background">
      <Hero />

    

      {/* Skin & Hair Concerns */}
      <SkinHairConcerns />

      {/* Treatments & Procedures */}
      <TreatmentsSection />

      {/* Statistics */}

    

      {/* About Section */}
      <AboutSection />

            <StatisticsSection />


        {/* Why Choose Us */}
      <WhyChooseUs />

      <TestimonialsSection />

      <FAQSection />

      <ContactSection />
    </div>
  );
}

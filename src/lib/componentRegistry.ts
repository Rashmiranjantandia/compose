import type { ComponentType } from "react";
import HeroSection from "@/components/ui/HeroSection";
import FeaturesSection from "@/components/ui/FeaturesSection";
import CardsSection from "@/components/ui/CardsSection";
import TestimonialsSection from "@/components/ui/TestimonialsSection";
import ContactSection from "@/components/ui/ContactSection";
import type { SectionProps } from "@/types/schema";

const componentRegistry: Record<string, ComponentType<SectionProps>> = {
  hero: HeroSection as ComponentType<SectionProps>,
  features: FeaturesSection as ComponentType<SectionProps>,
  cards: CardsSection as ComponentType<SectionProps>,
  testimonials: TestimonialsSection as ComponentType<SectionProps>,
  contact: ContactSection as ComponentType<SectionProps>,
};

export default componentRegistry;

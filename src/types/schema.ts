export interface HeroProps {
  title: string;
  subtitle: string;
  cta: string;
}

export interface FeatureItem {
  title: string;
  description: string;
}

export interface FeaturesProps {
  items: FeatureItem[];
}

export interface CardItem {
  title: string;
  description: string;
  icon: string;
}

export interface CardsProps {
  items: CardItem[];
}

export interface TestimonialItem {
  name: string;
  role: string;
  quote: string;
}

export interface TestimonialsProps {
  items: TestimonialItem[];
}

export interface ContactProps {
  heading: string;
  subheading: string;
  email: string;
}

export type SectionProps =
  | HeroProps
  | FeaturesProps
  | CardsProps
  | TestimonialsProps
  | ContactProps;

export interface Section {
  type: string;
  props: SectionProps;
}

export interface PageSchema {
  sections: Section[];
}

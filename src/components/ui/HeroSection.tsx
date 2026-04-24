import type { ReactNode } from "react";
import type { HeroProps } from "@/types/schema";

export default function HeroSection({
  title = "",
  subtitle = "",
  cta = "",
}: Partial<HeroProps>): ReactNode {
  return (
    <section className="flex flex-col items-center justify-center text-center py-24 px-8">
      {title && <h1 className="text-5xl font-bold text-[#F9FAFB] mb-4">{title}</h1>}
      {subtitle && <p className="text-lg text-[#9CA3AF] mb-8 max-w-xl">{subtitle}</p>}
      {cta && (
        <button className="bg-[#6366F1] text-[#F9FAFB] px-8 py-3 rounded-lg hover:bg-[#5855EB] transition-colors font-medium">
          {cta}
        </button>
      )}
    </section>
  );
}

import type { ReactNode } from "react";
import type { HeroProps } from "@/types/schema";

interface Props extends Partial<HeroProps> {
  onUpdate?: (key: string, value: string) => void;
}

export default function HeroSection({
  title = "",
  subtitle = "",
  cta = "",
  onUpdate,
}: Props): ReactNode {
  const editable = !!onUpdate;

  return (
    <section className="flex flex-col items-center justify-center text-center py-12 md:py-16 lg:py-24 px-4">
      <div className="max-w-2xl mx-auto w-full flex flex-col items-center gap-4 md:gap-6">
        {title && (
          <h1
            className="text-2xl md:text-4xl lg:text-5xl font-bold text-[#F9FAFB] leading-tight break-words outline-none"
            contentEditable={editable}
            suppressContentEditableWarning
            onBlur={editable ? (e) => onUpdate!("title", e.currentTarget.innerText) : undefined}
          >
            {title}
          </h1>
        )}
        {subtitle && (
          <p
            className="text-sm md:text-base lg:text-lg text-[#9CA3AF] break-words outline-none"
            contentEditable={editable}
            suppressContentEditableWarning
            onBlur={editable ? (e) => onUpdate!("subtitle", e.currentTarget.innerText) : undefined}
          >
            {subtitle}
          </p>
        )}
        {cta && (
          <button
            className="w-full md:w-auto bg-[#6366F1] text-[#F9FAFB] px-8 py-3 rounded-lg hover:bg-[#5855EB] transition-colors font-medium text-sm md:text-base outline-none"
            contentEditable={editable}
            suppressContentEditableWarning
            onBlur={editable ? (e) => onUpdate!("cta", e.currentTarget.innerText) : undefined}
          >
            {cta}
          </button>
        )}
      </div>
    </section>
  );
}

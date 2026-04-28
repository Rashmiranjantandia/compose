import type { ReactNode } from "react";
import type { TestimonialsProps } from "@/types/schema";

interface Props extends Partial<TestimonialsProps> {
  onUpdate?: (key: string, value: string) => void;
}

export default function TestimonialsSection({ items = [], onUpdate }: Props): ReactNode {
  if (items.length === 0) return null;

  const editable = !!onUpdate;

  return (
    <section className="py-8 md:py-12 lg:py-16 px-4 md:px-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-5xl mx-auto">
        {items.map((item, index) => (
          <div
            key={index}
            className="min-w-0 bg-[#1F2937] border border-[#374151] rounded-lg px-4 py-6 flex flex-col gap-3"
          >
            {item.quote && (
              <p
                className="text-sm md:text-base text-[#9CA3AF] leading-relaxed break-words outline-none"
                contentEditable={editable}
                suppressContentEditableWarning
                onBlur={
                  editable
                    ? (e) => onUpdate!(`items.${index}.quote`, e.currentTarget.innerText)
                    : undefined
                }
              >
                &ldquo;{item.quote}&rdquo;
              </p>
            )}
            <div className="mt-auto pt-2 border-t border-[#374151]">
              <p
                className="text-sm font-semibold text-[#F9FAFB] break-words outline-none"
                contentEditable={editable}
                suppressContentEditableWarning
                onBlur={
                  editable
                    ? (e) => onUpdate!(`items.${index}.name`, e.currentTarget.innerText)
                    : undefined
                }
              >
                {item.name ?? ""}
              </p>
              <p className="text-xs text-[#6366F1] break-words">{item.role ?? ""}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

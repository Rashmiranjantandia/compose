import type { ReactNode } from "react";
import type { TestimonialsProps } from "@/types/schema";

export default function TestimonialsSection({ items = [] }: Partial<TestimonialsProps>): ReactNode {
  if (items.length === 0) return null;

  return (
    <section className="py-16 px-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {items.map((item, index) => (
          <div
            key={index}
            className="bg-[#1F2937] border border-[#374151] rounded-lg p-6 flex flex-col gap-4"
          >
            {item.quote && (
              <p className="text-[#9CA3AF] text-sm leading-relaxed">
                &ldquo;{item.quote}&rdquo;
              </p>
            )}
            <div className="mt-auto">
              <p className="text-[#F9FAFB] font-semibold text-sm">{item.name ?? ""}</p>
              <p className="text-[#6366F1] text-xs">{item.role ?? ""}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

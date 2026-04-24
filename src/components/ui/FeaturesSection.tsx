import type { ReactNode } from "react";
import type { FeaturesProps } from "@/types/schema";

export default function FeaturesSection({ items = [] }: Partial<FeaturesProps>): ReactNode {
  if (items.length === 0) return null;

  return (
    <section className="py-16 px-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
        {items.map((item, index) => (
          <div
            key={index}
            className="bg-[#1F2937] border border-[#374151] rounded-lg p-6"
          >
            <h3 className="text-lg font-semibold text-[#F9FAFB] mb-2">{item.title ?? ""}</h3>
            <p className="text-sm text-[#9CA3AF]">{item.description ?? ""}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

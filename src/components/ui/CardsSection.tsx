import type { ReactNode } from "react";
import type { CardsProps } from "@/types/schema";

interface Props extends Partial<CardsProps> {
  onUpdate?: (key: string, value: string) => void;
}

export default function CardsSection({ items = [], onUpdate }: Props): ReactNode {
  if (items.length === 0) return null;

  const editable = !!onUpdate;

  return (
    <section className="py-8 md:py-12 lg:py-16 px-4 md:px-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
        {items.map((item, index) => (
          <div
            key={index}
            className="min-w-0 bg-[#1F2937] border border-[#374151] rounded-lg px-4 py-6 flex flex-col gap-2"
          >
            {item.icon && (
              <div className="text-2xl md:text-3xl">{item.icon}</div>
            )}
            <h3
              className="text-base md:text-lg font-semibold text-[#F9FAFB] break-words outline-none"
              contentEditable={editable}
              suppressContentEditableWarning
              onBlur={
                editable
                  ? (e) => onUpdate!(`items.${index}.title`, e.currentTarget.innerText)
                  : undefined
              }
            >
              {item.title ?? ""}
            </h3>
            <p
              className="text-sm md:text-base text-[#9CA3AF] break-words outline-none"
              contentEditable={editable}
              suppressContentEditableWarning
              onBlur={
                editable
                  ? (e) => onUpdate!(`items.${index}.description`, e.currentTarget.innerText)
                  : undefined
              }
            >
              {item.description ?? ""}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

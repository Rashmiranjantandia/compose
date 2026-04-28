import type { ReactNode } from "react";
import type { ContactProps } from "@/types/schema";

interface Props extends Partial<ContactProps> {
  onUpdate?: (key: string, value: string) => void;
}

export default function ContactSection({
  heading = "",
  subheading = "",
  email = "",
  onUpdate,
}: Props): ReactNode {
  const editable = !!onUpdate;

  return (
    <section className="py-8 md:py-12 lg:py-16 px-4 md:px-8 lg:px-16">
      <div className="max-w-xl mx-auto text-center">
        {heading && (
          <h2
            className="text-2xl md:text-3xl font-bold text-[#F9FAFB] mb-3 outline-none"
            contentEditable={editable}
            suppressContentEditableWarning
            onBlur={editable ? (e) => onUpdate!("heading", e.currentTarget.innerText) : undefined}
          >
            {heading}
          </h2>
        )}
        {subheading && (
          <p
            className="text-sm md:text-base text-[#9CA3AF] mb-8 outline-none"
            contentEditable={editable}
            suppressContentEditableWarning
            onBlur={
              editable ? (e) => onUpdate!("subheading", e.currentTarget.innerText) : undefined
            }
          >
            {subheading}
          </p>
        )}
        {email && (
          <a
            href={`mailto:${email}`}
            className="inline-block w-full md:w-auto bg-[#6366F1] text-[#F9FAFB] px-8 py-3 rounded-lg hover:bg-[#5855EB] transition-colors font-medium text-sm md:text-base"
          >
            {email}
          </a>
        )}
      </div>
    </section>
  );
}

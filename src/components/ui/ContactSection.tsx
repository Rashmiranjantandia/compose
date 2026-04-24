import type { ReactNode } from "react";
import type { ContactProps } from "@/types/schema";

export default function ContactSection({
  heading = "",
  subheading = "",
  email = "",
}: Partial<ContactProps>): ReactNode {
  return (
    <section className="py-16 px-8">
      <div className="max-w-xl mx-auto text-center">
        {heading && <h2 className="text-3xl font-bold text-[#F9FAFB] mb-3">{heading}</h2>}
        {subheading && <p className="text-[#9CA3AF] mb-8">{subheading}</p>}
        {email && (
          <a
            href={`mailto:${email}`}
            className="inline-block bg-[#6366F1] text-[#F9FAFB] px-8 py-3 rounded-lg hover:bg-[#5855EB] transition-colors font-medium"
          >
            {email}
          </a>
        )}
      </div>
    </section>
  );
}

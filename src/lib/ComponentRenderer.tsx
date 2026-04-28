import type { ReactNode } from "react";
import type { PageSchema, SectionProps } from "@/types/schema";
import componentRegistry from "@/lib/componentRegistry";

interface ComponentRendererProps {
  schema: PageSchema;
  isEditable?: boolean;
  onUpdate?: (sectionIndex: number, key: string, value: string) => void;
}

export default function ComponentRenderer({
  schema,
  isEditable = false,
  onUpdate,
}: ComponentRendererProps): ReactNode {
  return (
    <div className="w-full">
      {schema.sections.map((section, index) => {
        const Component = componentRegistry[section.type];

        if (!Component) {
          return null;
        }

        // Only pass update handler when editing is enabled
        const updateHandler =
          isEditable && onUpdate
            ? (key: string, value: string) => onUpdate(index, key, value)
            : undefined;

        // onUpdate is a UI-only callback — cast through unknown to satisfy SectionProps
        const props = { ...section.props, onUpdate: updateHandler } as unknown as SectionProps;

        if (!isEditable) {
          // Read-only: no hover overlay, no wrapper group
          return (
            <div key={`${section.type}-${index}`} data-section={section.type}>
              <Component {...props} />
            </div>
          );
        }

        return (
          <div
            key={`${section.type}-${index}`}
            data-section={section.type}
            className="group relative"
          >
            <Component {...props} />
            <div className="absolute inset-0 pointer-events-none rounded-lg border-2 border-transparent group-hover:border-indigo-500 transition-all duration-200" />
          </div>
        );
      })}
    </div>
  );
}

import type { ReactNode } from "react";
import type { PageSchema } from "@/types/schema";
import componentRegistry from "@/lib/componentRegistry";

interface ComponentRendererProps {
  schema: PageSchema;
}

export default function ComponentRenderer({ schema }: ComponentRendererProps): ReactNode {
  return (
    <div className="w-full">
      {schema.sections.map((section, index) => {
        const Component = componentRegistry[section.type];

        if (!Component) {
          return null;
        }

        return <Component key={`${section.type}-${index}`} {...section.props} />;
      })}
    </div>
  );
}

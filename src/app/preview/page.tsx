"use client";

import { useEffect, useState } from "react";
import ComponentRenderer from "@/lib/ComponentRenderer";
import type { PageSchema } from "@/types/schema";

export default function PreviewPage() {
  const [schema, setSchema] = useState<PageSchema | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem("compose_schema");
      if (raw) {
        const parsed: PageSchema = JSON.parse(raw);
        setSchema(parsed);
      }
    } catch {
      // malformed JSON — fall through to fallback
    }
    setReady(true);
  }, []);

  function handleUpdate(sectionIndex: number, key: string, value: string) {
    if (!schema) return;

    const sections = schema.sections.map((section, i) => {
      if (i !== sectionIndex) return section;

      const props = JSON.parse(JSON.stringify(section.props)) as Record<string, unknown>;
      const parts = key.split(".");

      if (parts.length === 1) {
        props[parts[0]] = value;
      } else if (parts.length === 3 && parts[0] === "items") {
        const itemIndex = parseInt(parts[1], 10);
        const field = parts[2];
        const items = props["items"] as Record<string, unknown>[];
        if (Array.isArray(items) && items[itemIndex]) {
          items[itemIndex] = { ...items[itemIndex], [field]: value };
        }
      }

      return { ...section, props: props as unknown as typeof section.props };
    });

    const updated = { sections };
    setSchema(updated);
    sessionStorage.setItem("compose_schema", JSON.stringify(updated));
  }

  if (!ready) return null;

  if (!schema) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0B0F19] text-[#9CA3AF] text-sm">
        No preview available. Generate a website first.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0B0F19] overflow-x-hidden">
      <ComponentRenderer schema={schema} isEditable={true} onUpdate={handleUpdate} />
    </div>
  );
}

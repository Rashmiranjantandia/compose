"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import ComponentRenderer from "@/lib/ComponentRenderer";
import type { PageSchema, Section } from "@/types/schema";


// ── SECTION TYPES ─────────────────────────────────────────────────────────────

type SectionType = "hero" | "features" | "testimonials" | "contact" | "cards";

// Keywords that trigger each section type
const SECTION_MAP: Record<SectionType, string[]> = {
  hero:         ["hero", "landing", "homepage", "home page"],
  features:     ["feature", "benefit", "advantage"],
  testimonials: ["testimonial", "review", "feedback"],
  contact:      ["contact", "email", "form", "reach"],
  cards:        ["card", "service", "pricing", "plan"],
};

// Canonical display order — sections are always sorted this way
const SECTION_ORDER: SectionType[] = [
  "hero",
  "features",
  "cards",
  "testimonials",
  "contact",
];

// Single source of truth for default section props
function buildSection(type: SectionType): Section {
  switch (type) {
    case "hero":
      return {
        type: "hero",
        props: {
          title: "Welcome to Your Website",
          subtitle: "Built with Compose — the AI website generator.",
          cta: "Get Started",
        },
      };
    case "features":
      return {
        type: "features",
        props: {
          items: [
            { title: "Fast", description: "Instant generation" },
            { title: "Modern", description: "Clean UI components" },
            { title: "Responsive", description: "Works everywhere" },
            { title: "Customizable", description: "Easy to edit" },
          ],
        },
      };
    case "cards":
      return {
        type: "cards",
        props: {
          items: [
            { title: "Service One", description: "Core offering.", icon: "⚡" },
            { title: "Service Two", description: "Advanced tier.", icon: "🚀" },
            { title: "Service Three", description: "Enterprise plan.", icon: "🏆" },
          ],
        },
      };
    case "testimonials":
      return {
        type: "testimonials",
        props: {
          items: [
            { name: "Alex Johnson", role: "CEO, TechCorp", quote: "Absolutely love this product!" },
            { name: "Maria Lee", role: "Designer, Studio", quote: "Changed how we work entirely." },
          ],
        },
      };
    case "contact":
      return {
        type: "contact",
        props: {
          heading: "Get in Touch",
          subheading: "We'd love to hear from you.",
          email: "hello@compose.ai",
        },
      };
  }
}

// Returns true if any of the section's keywords appear in the prompt
function matchesKeywords(type: SectionType, lower: string): boolean {
  return SECTION_MAP[type].some((kw) => lower.includes(kw));
}

// Enforce canonical order across a set of types
function orderSections(types: Set<SectionType>): Section[] {
  return SECTION_ORDER.filter((t) => types.has(t)).map(buildSection);
}

// ── FIRST GENERATE ─────────────────────────────────────────────────────────────
// Hero is always included. Additional sections are added only when the prompt
// explicitly matches their keywords.
function generateSchema(prompt: string): PageSchema {
  const lower = prompt.toLowerCase();
  const types = new Set<SectionType>(["hero"]);

  (["features", "cards", "testimonials", "contact"] as SectionType[]).forEach((t) => {
    if (matchesKeywords(t, lower)) types.add(t);
  });

  return { sections: orderSections(types) };
}

// ── UPDATE SCHEMA ──────────────────────────────────────────────────────────────
// Step 1: extract and remove any "remove <type>" commands.
// Step 2: add any new sections matched by keywords (skip already-present ones).
// Step 3: re-enforce canonical order.
function updateSchema(existing: PageSchema, prompt: string): PageSchema {
  const lower = prompt.toLowerCase();

  // Step 1 — Remove
  const removeMatch = lower.match(/remove\s+(hero|features|testimonials|contact|cards)/i);
  const toRemove = removeMatch ? removeMatch[1].toLowerCase() as SectionType : null;

  let currentTypes = new Set<SectionType>(
    existing.sections.map((s) => s.type as SectionType)
  );

  if (toRemove) {
    currentTypes.delete(toRemove);
    // After removing, return immediately — do not also try to add from same prompt
    // (e.g. "remove cards" should not accidentally re-add cards via keyword match)
    return { sections: orderSections(currentTypes) };
  }

  // Step 2 — Add missing sections that match keywords
  (["features", "cards", "testimonials", "contact"] as SectionType[]).forEach((t) => {
    if (matchesKeywords(t, lower) && !currentTypes.has(t)) {
      currentTypes.add(t);
    }
  });

  // Hero must always be present
  currentTypes.add("hero");

  // Step 3 — Re-order and return
  return { sections: orderSections(currentTypes) };
}


function GeneratePageInner() {
  const searchParams = useSearchParams();
  const urlPrompt = searchParams.get("prompt") || "";

  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isPreview, setIsPreview] = useState(false);
  const [output, setOutput] = useState<PageSchema | null>(null);

  function handleGenerate(promptOverride?: string) {
    const activePrompt = promptOverride ?? input;
    if (!activePrompt.trim()) return;

    const isCommand =
      activePrompt.toLowerCase().includes("add") ||
      activePrompt.toLowerCase().includes("remove");

    setIsLoading(true);

    setTimeout(() => {
      let schema: PageSchema;

      if (!output || !isCommand) {
        // REPLACE MODE — full prompt rebuilds the page from scratch
        schema = generateSchema(activePrompt);
      } else {
        // UPDATE MODE — add/remove commands patch the existing schema
        schema = updateSchema(output, activePrompt);
      }

      setOutput(schema);
      sessionStorage.setItem("compose_schema", JSON.stringify(schema));
      sessionStorage.setItem("compose_input", activePrompt);
      setIsLoading(false);
    }, 1000);
  }

  // sessionStorage is the source of truth.
  // URL prompt is only used when nothing has been saved yet.
  useEffect(() => {
    try {
      const savedSchema = sessionStorage.getItem("compose_schema");
      const savedInput = sessionStorage.getItem("compose_input");

      if (savedSchema) {
        setOutput(JSON.parse(savedSchema));
        if (savedInput) setInput(savedInput);
        return;
      }
    } catch {
      // ignore malformed data
    }

    if (urlPrompt) {
      setInput(urlPrompt);
      handleGenerate(urlPrompt);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleBack() {
    setIsPreview(false);
  }

  // Handles inline edits from contentEditable section fields.
  // key format: "fieldName" for scalar props, "items.N.fieldName" for array items.
  function handleSectionUpdate(sectionIndex: number, key: string, value: string) {
    if (!output) return;

    const sections = output.sections.map((section, i) => {
      if (i !== sectionIndex) return section;

      // Deep-clone the props so we mutate only this section
      const props = JSON.parse(JSON.stringify(section.props)) as Record<string, unknown>;

      const parts = key.split(".");

      if (parts.length === 1) {
        // Scalar field: e.g. "title"
        props[parts[0]] = value;
      } else if (parts.length === 3 && parts[0] === "items") {
        // Array item field: e.g. "items.0.title"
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
    setOutput(updated);
    sessionStorage.setItem("compose_schema", JSON.stringify(updated));
  }



  // ── FULL-SCREEN PREVIEW MODE ──────────────────────────────────────────────
  if (isPreview && output) {
    return (
      <div className="min-h-screen bg-[#0B0F19] overflow-x-hidden">
        {/* Floating bar */}
        <div className="fixed top-0 left-0 right-0 z-50 bg-[#111827] border-b border-[#374151] flex items-center justify-between px-6 py-3">
          <button
            onClick={handleBack}
            className="text-sm text-[#9CA3AF] hover:text-[#F9FAFB] transition-colors"
          >
            ← Back
          </button>
          <span className="text-sm font-medium text-[#F9FAFB]">Preview</span>
          <button
            disabled
            className="text-sm text-[#9CA3AF] opacity-50 cursor-not-allowed"
          >
            Edit
          </button>
        </div>
        {/* Preview Content */}
        <div className="pt-12 w-full">
          <ComponentRenderer schema={output} isEditable={false} />
        </div>
      </div>
    );
  }

  // ── PLAYGROUND / EDITOR MODE ──────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-[#0B0F19] px-6 py-8">
      <div className="max-w-5xl mx-auto flex flex-col gap-6">

        {/* Title */}
        <h1 className="text-2xl font-bold text-[#F9FAFB]">Compose</h1>

        {/* Prompt Textarea */}
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          rows={4}
          className="w-full bg-[#1F2937] border border-[#374151] rounded-lg p-4 text-[#F9FAFB] placeholder-[#9CA3AF] focus:outline-none focus:border-[#6366F1] resize-none font-sans text-sm"
          placeholder="Describe your website, or type changes like 'add testimonials'..."
        />

        {/* Controls Row */}
        <div className="flex items-center gap-3 flex-wrap">
          {/* Generate / Update Button */}
          <button
            onClick={() => handleGenerate()}
            disabled={isLoading || !input.trim()}
            className="px-6 py-2 bg-[#6366F1] text-[#F9FAFB] rounded-lg text-sm font-medium transition-colors hover:bg-[#5855EB] disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isLoading
              ? output
                ? "Updating..."
                : "Generating..."
              : output
              ? "Update"
              : "Generate"}
          </button>

          {/* Full Preview Button */}
          {output && (
            <button
              onClick={() => setIsPreview(true)}
              className="px-6 py-2 bg-[#1F2937] border border-[#374151] text-[#F9FAFB] rounded-lg text-sm font-medium transition-colors hover:border-[#6366F1]"
            >
              Full Preview
            </button>
          )}
        </div>

        {/* Inline Preview */}
        {output && !isLoading && (
          <div className="mt-6 border border-[#374151] rounded-lg overflow-hidden">
            <ComponentRenderer schema={output} isEditable={false} />
          </div>
        )}

        {/* Loading placeholder */}
        {isLoading && (
          <div className="mt-2 border border-[#374151] rounded-lg flex items-center justify-center h-48 text-[#9CA3AF] text-sm">
            {output ? "Updating preview..." : "Generating your website..."}
          </div>
        )}
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#0B0F19] flex items-center justify-center text-[#9CA3AF]">
          Loading...
        </div>
      }
    >
      <GeneratePageInner />
    </Suspense>
  );
}

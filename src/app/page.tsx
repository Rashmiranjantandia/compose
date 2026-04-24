"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { ReactNode } from "react";

const suggestions = [
  {
    label: "SaaS Landing",
    prompt:
      "A modern SaaS landing page with hero section, features, pricing cards, and customer reviews",
  },
  {
    label: "Dashboard",
    prompt:
      "An analytics dashboard with stats overview, service cards, and performance tracking",
  },
  {
    label: "Portfolio",
    prompt:
      "A creative portfolio website with project showcase cards, about section, and contact form",
  },
  {
    label: "Blog",
    prompt:
      "A minimal blog homepage with featured articles, category cards, and email newsletter signup",
  },
];

export default function HomePage(): ReactNode {
  const [prompt, setPrompt] = useState<string>("");
  const router = useRouter();

  function handleGenerate(): void {
    if (prompt.trim() === "") return;
    router.push(`/dashboard/generate?prompt=${encodeURIComponent(prompt.trim())}`);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>): void {
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
      handleGenerate();
    }
  }

  function handleSuggestionClick(suggestionPrompt: string): void {
    setPrompt(suggestionPrompt);
  }

  return (
    <main className="w-full h-screen flex flex-col items-center justify-center px-4">
      <div className="w-full max-w-2xl flex flex-col gap-6">
        {/* Heading */}
        <div className="text-center">
          <h1 className="text-4xl font-bold text-[#F9FAFB] mb-2">Compose</h1>
          <p className="text-[#9CA3AF] text-base">
            Describe your website and we&apos;ll build it for you.
          </p>
        </div>

        {/* Input */}
        <textarea
          id="prompt-input"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          onKeyDown={handleKeyDown}
          rows={5}
          className="w-full bg-[#1F2937] border border-[#374151] rounded-lg p-4 text-[#F9FAFB] placeholder-[#9CA3AF] focus:outline-none focus:border-[#6366F1] resize-none font-sans text-sm"
          placeholder="Describe the website you want to generate..."
        />

        {/* Suggestion Chips */}
        <div className="flex flex-wrap gap-2 justify-center">
          {suggestions.map((s) => (
            <button
              key={s.label}
              onClick={() => handleSuggestionClick(s.prompt)}
              className="px-4 py-2 bg-[#1F2937] border border-[#374151] rounded-lg text-sm text-[#9CA3AF] hover:text-[#F9FAFB] hover:border-[#6366F1] transition-colors"
            >
              {s.label}
            </button>
          ))}
        </div>

        {/* Button */}
        <button
          id="generate-btn"
          onClick={handleGenerate}
          className="w-full bg-[#6366F1] text-[#F9FAFB] py-3 rounded-lg hover:bg-[#5855EB] transition-colors font-medium"
        >
          Generate Website
        </button>

        {/* Hint */}
        <p className="text-center text-xs text-[#9CA3AF]">
          Tip: Press <kbd className="font-mono bg-[#1F2937] border border-[#374151] rounded px-1 py-0.5">Ctrl + Enter</kbd> to generate
        </p>
      </div>
    </main>
  );
}

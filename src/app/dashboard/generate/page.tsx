"use client";

import type { ReactNode } from "react";
import Sidebar from "@/components/dashboard/Sidebar";
import Header from "@/components/dashboard/Header";

const mockOutput = {
  sections: [
    {
      type: "hero",
      props: {
        title: "Build your website instantly",
        subtitle: "Generate websites using AI",
        cta: "Get Started",
      },
    },
    {
      type: "features",
      props: {
        items: [
          { title: "Fast", description: "Instant generation" },
          { title: "Modern", description: "Clean UI components" },
          { title: "Responsive", description: "Works on all devices" },
          { title: "Customizable", description: "Easy to modify" },
        ],
      },
    },
  ],
};

export default function GeneratePage(): ReactNode {
  return (
    <div className="flex h-screen bg-[#0B0F19]">
      {/* Sidebar */}
      <Sidebar activeItem="compose" />

      {/* Main Content */}
      <div className="flex-1 ml-64 flex flex-col">
        {/* Header */}
        <Header title="Compose" />

        {/* Content Area */}
        <div className="flex-1 overflow-auto bg-[#0B0F19] p-8">
          <div className="max-w-4xl mx-auto space-y-6">
            {/* Textarea */}
            <div>
              <label className="block text-sm font-medium text-[#F9FAFB] mb-3">
                Describe your website
              </label>
              <textarea
                className="w-full h-48 bg-[#1F2937] border border-[#374151] rounded-lg p-4 text-[#F9FAFB] placeholder-[#9CA3AF] focus:outline-none focus:border-[#6366F1] resize-none font-sans"
                placeholder="Describe the website you want to generate..."
              />
            </div>

            {/* Generate Button */}
            <div>
              <button className="bg-[#6366F1] text-[#F9FAFB] px-8 py-3 rounded-lg hover:bg-[#5855EB] transition-colors font-medium">
                Generate
              </button>
            </div>

            {/* Output Section */}
            <div>
              <label className="block text-sm font-medium text-[#F9FAFB] mb-3">
                Generated Output
              </label>
              <div className="bg-[#1F2937] border border-[#374151] rounded-lg p-6 h-96 overflow-auto">
                <pre className="font-mono text-sm text-[#9CA3AF] whitespace-pre-wrap break-words">
                  {JSON.stringify(mockOutput, null, 2)}
                </pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

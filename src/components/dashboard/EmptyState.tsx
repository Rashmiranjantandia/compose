import type { ReactNode } from "react";

export default function EmptyState(): ReactNode {
  return (
    <div className="flex flex-col items-center justify-center h-96">
      <h3 className="text-2xl font-semibold text-[#F9FAFB] mb-2">
        No projects yet
      </h3>
      <p className="text-[#9CA3AF] text-lg">
        Create your first website to get started.
      </p>
    </div>
  );
}

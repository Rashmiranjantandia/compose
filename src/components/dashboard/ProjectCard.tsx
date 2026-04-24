import type { ReactNode } from "react";

interface ProjectCardProps {
  name: string;
  lastEdited: string;
}

export default function ProjectCard({
  name,
  lastEdited,
}: ProjectCardProps): ReactNode {
  return (
    <div className="bg-[#1F2937] border border-[#374151] rounded-lg p-6 hover:shadow-lg hover:border-[#6366F1] transition-all">
      {/* Project Header */}
      <h3 className="text-lg font-semibold text-[#F9FAFB] mb-2">{name}</h3>

      {/* Last Edited */}
      <p className="text-sm text-[#9CA3AF] mb-6">{lastEdited}</p>

      {/* Open Button */}
      <button className="w-full bg-[#6366F1] text-[#F9FAFB] px-4 py-2 rounded-lg hover:bg-[#5855EB] transition-colors font-medium text-sm">
        Open
      </button>
    </div>
  );
}

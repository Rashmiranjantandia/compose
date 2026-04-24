import type { ReactNode } from "react";

interface HeaderProps {
  title: string;
}

export default function Header({ title }: HeaderProps): ReactNode {
  return (
    <div className="bg-[#0B0F19] border-b border-[#374151] px-6 py-4 flex justify-between items-center">
      {/* Title */}
      <h2 className="text-3xl font-bold text-[#F9FAFB]">{title}</h2>

      {/* Create New Button */}
      <button className="bg-[#6366F1] text-[#F9FAFB] px-6 py-2 rounded-lg hover:bg-[#5855EB] transition-colors font-medium">
        Create New
      </button>
    </div>
  );
}

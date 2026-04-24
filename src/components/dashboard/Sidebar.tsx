import type { ReactNode } from "react";

interface SidebarProps {
  activeItem: string;
}

export default function Sidebar({ activeItem }: SidebarProps): ReactNode {
  const navItems = [
    { id: "dashboard", label: "Dashboard" },
    { id: "compose", label: "Compose" },
    { id: "projects", label: "Projects" },
    { id: "templates", label: "Templates" },
    { id: "settings", label: "Settings" },
  ];

  return (
    <aside className="w-64 bg-[#111827] border-r border-[#374151] h-screen fixed left-0 top-0 flex flex-col p-6">
      {/* Logo */}
      <div className="mb-12">
        <h1 className="text-2xl font-bold text-[#F9FAFB]">Compose</h1>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-2">
        {navItems.map((item) => (
          <button
            key={item.id}
            className={`px-4 py-3 rounded-lg text-left transition-colors font-medium ${ 
              activeItem === item.id
                ? "bg-[#6366F1]/20 text-[#6366F1]"
                : "text-[#9CA3AF] hover:text-[#F9FAFB] hover:bg-[#1F2937]"
            }`}
          >
            {item.label}
          </button>
        ))}
      </nav>
    </aside>
  );
}

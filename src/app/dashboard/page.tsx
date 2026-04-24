"use client";

import type { ReactNode } from "react";
import Sidebar from "@/components/dashboard/Sidebar";
import Header from "@/components/dashboard/Header";
import ProjectCard from "@/components/dashboard/ProjectCard";
import EmptyState from "@/components/dashboard/EmptyState";

interface Project {
  id: string;
  name: string;
  lastEdited: string;
}

const mockProjects: Project[] = [
  {
    id: "1",
    name: "Personal Portfolio",
    lastEdited: "Edited 2 days ago",
  },
  {
    id: "2",
    name: "E-Commerce Site",
    lastEdited: "Edited 1 week ago",
  },
  {
    id: "3",
    name: "Blog Platform",
    lastEdited: "Edited today",
  },
];

export default function DashboardPage(): ReactNode {
  const hasProjects = mockProjects.length > 0;

  return (
    <div className="flex h-screen bg-[#0B0F19]">
      {/* Sidebar */}
      <Sidebar activeItem="dashboard" />

      {/* Main Content */}
      <div className="flex-1 ml-64 flex flex-col">
        {/* Header */}
        <Header title="Dashboard" />

        {/* Content Area */}
        <div className="flex-1 overflow-auto bg-[#0B0F19] p-8">
          {hasProjects ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {mockProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  name={project.name}
                  lastEdited={project.lastEdited}
                />
              ))}
            </div>
          ) : (
            <EmptyState />
          )}
        </div>
      </div>
    </div>
  );
}

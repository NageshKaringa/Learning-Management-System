"use client";

import { Layout, Compass, BarChart, List } from "lucide-react";
import { SidebarItem } from "./sidebar-item";
import { usePathname } from "next/navigation";

const guestRoutes = [
  { icon: Layout, label: "Dashboard", href: `/` },
  { icon: Compass, label: "Browse", href: `/search` },
];

const teacherRoutes = [
  { icon: List, label: "Courses", href: `/teacher/courses` },
  { icon: BarChart, label: "Analytics", href: `/teacher/analytics` },
];

export const SidebarRoutes = () => {
  const pathname = usePathname();
  const isTeacherPage = pathname?.includes("/teacher");
  const routes = isTeacherPage ? teacherRoutes : guestRoutes;

  return (
    <div className="flex flex-col gap-3">
      {/* Section label */}
      <div className="px-2">
        <div className="flex items-center gap-2">
          <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
            {isTeacherPage ? "Teacher" : "Student"}
          </div>
          <div className="h-px flex-1 bg-slate-200/60" />
        </div>
      </div>

      {/* Routes */}
      <div className="flex flex-col gap-1 px-1">
        {routes.map((route) => (
          <SidebarItem
            key={route.href}
            icon={route.icon}
            href={route.href}
            label={route.label}
          />
        ))}
      </div>

      {/* Small vibe card */}
      <div className="mt-2 px-2">
        <div className="rounded-2xl border border-slate-200/60 bg-white/45 backdrop-blur p-3">
          <div className="text-xs font-semibold text-slate-800">
            {isTeacherPage ? "Tip for teachers" : "Tip for students"}
          </div>
          <div className="mt-1 text-xs text-slate-600">
            {isTeacherPage
              ? "Publish chapters to make them visible to learners."
              : "Use Browse to discover courses faster."}
          </div>
        </div>
      </div>
    </div>
  );
};

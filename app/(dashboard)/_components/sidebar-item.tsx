"use client";

import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";

interface SidebarItemProps {
  icon: LucideIcon;
  label: string;
  href: string;
}

export const SidebarItem = ({ icon: Icon, label, href }: SidebarItemProps) => {
  const pathname = usePathname();
  const router = useRouter();

  const isActive =
    (pathname === "/" && href === "/") ||
    pathname === href ||
    pathname?.startsWith(`${href}/`);

  return (
    <button
      type="button"
      onClick={() => router.push(href)}
      className={cn(
        "group relative w-full",
        "flex items-center gap-x-2",
        "rounded-xl px-3 py-2.5",
        "text-sm font-[500] text-slate-700",
        "transition-all duration-300 ease-out",
        "hover:-translate-y-[1px] hover:bg-white/50 hover:backdrop-blur",
        "hover:shadow-[0_1px_1px_rgba(15,23,42,0.04),0_10px_18px_rgba(15,23,42,0.06)]",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-200/70",
        isActive &&
        "bg-gradient-to-r from-sky-50/70 via-white/50 to-violet-50/50 text-sky-800 shadow-sm"
      )}
    >
      {/* Aurora glow behind active item */}
      {isActive && (
        <span className="pointer-events-none absolute -inset-3 rounded-2xl bg-[radial-gradient(circle_at_30%_30%,rgba(14,165,233,0.18),transparent_60%),radial-gradient(circle_at_70%_40%,rgba(168,85,247,0.14),transparent_60%)]" />
      )}

      {/* Left active indicator */}
      <span
        className={cn(
          "relative z-10 mr-1 h-5 w-1 rounded-full bg-transparent transition",
          isActive && "bg-sky-600"
        )}
      />

      <Icon
        size={18}
        className={cn(
          "relative z-10 text-slate-500 transition",
          "group-hover:text-slate-900",
          isActive && "text-sky-700 group-hover:text-sky-700"
        )}
      />

      <span className="relative z-10 truncate">{label}</span>

      {/* Subtle arrow on hover */}
      <span className="relative z-10 ml-auto translate-x-[-2px] text-slate-400 opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100">
        →
      </span>
    </button>
  );
};

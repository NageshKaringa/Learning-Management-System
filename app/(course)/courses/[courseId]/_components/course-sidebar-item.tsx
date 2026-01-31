"use client";

import { cn } from "@/lib/utils";
import { CheckCircle, Lock, PlayCircle } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";

interface CourseSidebarItemProps {
  id: string;
  label: string;
  isCompleted: boolean;
  isLocked: boolean;
  courseId: string;
}

export const CourseSidebarItem = ({
  id,
  label,
  isCompleted,
  isLocked,
  courseId,
}: CourseSidebarItemProps) => {
  const pathname = usePathname();
  const router = useRouter();

  const isActive = pathname?.includes(id);
  const Icon = isLocked ? Lock : isCompleted ? CheckCircle : PlayCircle;

  return (
    <button
      onClick={() => router.push(`/courses/${courseId}/chapters/${id}`)}
      type="button"
      className={cn(
        "group relative flex w-full items-center gap-x-3 rounded-2xl px-3 py-2.5 text-left",
        "transition-all duration-300 ease-out",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-200/70",
        isLocked ? "cursor-not-allowed opacity-90" : "cursor-pointer",
        // hover surface (glass)
        !isActive &&
        "hover:-translate-y-[1px] hover:bg-white/50 hover:backdrop-blur hover:shadow-[0_1px_1px_rgba(15,23,42,0.04),0_10px_18px_rgba(15,23,42,0.06)]",
        // active surface (aurora)
        isActive &&
        "bg-gradient-to-r from-sky-50/70 via-white/55 to-violet-50/55 shadow-sm ring-1 ring-sky-200/60"
      )}
      disabled={isLocked}
      title={label}
    >
      {/* Aurora glow behind active item */}
      {isActive && (
        <span className="pointer-events-none absolute -inset-3 rounded-3xl bg-[radial-gradient(circle_at_30%_30%,rgba(14,165,233,0.18),transparent_60%),radial-gradient(circle_at_70%_40%,rgba(168,85,247,0.14),transparent_60%)]" />
      )}

      {/* Icon bubble */}
      <div
        className={cn(
          "relative z-10 flex h-9 w-9 items-center justify-center rounded-xl",
          "border border-slate-200/70 bg-white/60 backdrop-blur-md",
          "transition-all duration-300 ease-out",
          !isActive &&
          !isLocked &&
          "group-hover:bg-white/70 group-hover:border-slate-200",
          isActive && "border-sky-200/70 bg-white/70",
          isCompleted && "border-emerald-200/70 bg-emerald-50/60",
          isLocked && "border-slate-200/70 bg-slate-50/50"
        )}
      >
        <Icon
          className={cn(
            "h-5 w-5 transition",
            isCompleted ? "text-emerald-700" : "text-slate-600",
            isActive && !isCompleted && "text-sky-700",
            isLocked && "text-slate-500"
          )}
        />
      </div>

      {/* Text */}
      <div className="relative z-10 min-w-0 flex-1">
        <p
          className={cn(
            "truncate text-sm font-semibold",
            isActive ? "text-sky-800" : "text-slate-900",
            isCompleted && "text-emerald-800",
            isLocked && "text-slate-700"
          )}
        >
          {label}
        </p>
        <p className="text-xs text-slate-500">
          {isLocked ? "Locked" : isCompleted ? "Completed" : "In progress"}
        </p>
      </div>

      {/* Active / state indicator */}
      <div
        className={cn(
          "relative z-10 h-6 w-1 rounded-full bg-transparent transition",
          isActive && (isCompleted ? "bg-emerald-600" : "bg-sky-600")
        )}
      />
    </button>
  );
};

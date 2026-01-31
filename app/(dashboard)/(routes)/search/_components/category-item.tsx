"use client";

import { cn } from "@/lib/utils";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { IconType } from "react-icons";
import qs from "query-string";

interface CategoryItemProps {
  label: string;
  value?: string;
  icon?: IconType;
}

export const CategoryItem = ({ label, value, icon: Icon }: CategoryItemProps) => {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();

  const currentCategoryId = searchParams.get("categoryId");
  const currentTitle = searchParams.get("title");

  const isSelected = currentCategoryId === value;

  const onClick = () => {
    const url = qs.stringifyUrl(
      {
        url: pathname,
        query: {
          title: currentTitle,
          categoryId: isSelected ? null : value,
        },
      },
      { skipNull: true, skipEmptyString: true }
    );

    router.push(url);
  };

  return (
    <button
      onClick={onClick}
      type="button"
      className={cn(
        "relative inline-flex items-center gap-x-2 whitespace-nowrap rounded-full px-3.5 py-2 text-sm",
        "border border-slate-200/70 bg-white/60 backdrop-blur-md",
        "text-slate-700",
        "transition-all duration-300 ease-out",
        "hover:-translate-y-0.5 hover:border-sky-200/80 hover:bg-white/70",
        "hover:shadow-[0_1px_1px_rgba(15,23,42,0.04),0_10px_18px_rgba(15,23,42,0.08)]",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300/70",
        isSelected &&
        "border-sky-300/80 bg-gradient-to-r from-sky-50/80 via-white/70 to-violet-50/70 text-sky-800 shadow-sm"
      )}
    >
      {/* subtle glow for selected chip */}
      {isSelected && (
        <span className="pointer-events-none absolute -inset-2 rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(14,165,233,0.18),transparent_60%),radial-gradient(circle_at_70%_40%,rgba(168,85,247,0.14),transparent_60%)]" />
      )}

      <span className="relative flex items-center gap-x-2">
        {Icon && (
          <span className={cn("opacity-90", isSelected ? "opacity-100" : "opacity-80")}>
            <Icon size={18} />
          </span>
        )}
        <span className="truncate">{label}</span>
      </span>
    </button>
  );
};

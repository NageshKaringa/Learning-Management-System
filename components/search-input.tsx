"use client";

import { Search } from "lucide-react";
import { Input } from "./ui/input";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { useDebounce } from "@/hooks/use-debounce";
import qs from "query-string";

export const SearchInput = () => {
  const [value, setValue] = useState("");
  const debouncedValue = useDebounce(value);

  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();

  const currentCategoryId = searchParams.get("categoryId");

  useEffect(() => {
    const url = qs.stringifyUrl(
      {
        url: pathname,
        query: {
          categoryId: currentCategoryId,
          title: debouncedValue || undefined,
        },
      },
      { skipEmptyString: true, skipNull: true }
    );

    router.push(url);
  }, [debouncedValue, currentCategoryId, pathname, router]);

  return (
    <div className="relative w-full group">
      {/* soft aurora glow behind input */}
      <div className="pointer-events-none absolute -inset-2 rounded-full opacity-0 blur-xl transition duration-300 group-focus-within:opacity-100 bg-[radial-gradient(circle_at_30%_20%,rgba(14,165,233,0.22),transparent_60%),radial-gradient(circle_at_70%_40%,rgba(168,85,247,0.18),transparent_60%)]" />

      {/* icon */}
      <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 transition group-focus-within:text-slate-600" />

      <Input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Search courses"
        className={[
          "h-10 w-full rounded-full pl-9 pr-4 text-sm",
          "border border-slate-200/70",
          "bg-white/60 backdrop-blur-md",
          "shadow-[0_1px_1px_rgba(15,23,42,0.04),0_8px_18px_rgba(15,23,42,0.06)]",
          "transition-all duration-300 ease-out",
          "hover:bg-white/70 hover:border-slate-200",
          "focus:bg-white/75",
          "focus-visible:ring-2 focus-visible:ring-sky-200/70 focus-visible:ring-offset-0",
          "placeholder:text-slate-400",
        ].join(" ")}
      />
    </div>
  );
};

"use client";

import { Category } from "@prisma/client";
import {
  FcEngineering,
  FcFilmReel,
  FcMusic,
  FcOldTimeCamera,
  FcSportsMode,
  FcSalesPerformance,
  FcMultipleDevices,
  FcMenu,
} from "react-icons/fc";
import { IconType } from "react-icons";
import { CategoryItem } from "./category-item";

interface CategoriesProps {
  items: Category[];
}

// Safer: allow any category name without breaking
const iconMap: Record<string, IconType> = {
  Music: FcMusic,
  Photography: FcOldTimeCamera,
  Fitness: FcSportsMode,
  Accounting: FcSalesPerformance,
  "Computer Science": FcMultipleDevices,
  Filming: FcFilmReel,
  Engineering: FcEngineering,
};

export const Categories = ({ items }: CategoriesProps) => {
  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold text-slate-900">Categories</h2>
        <p className="text-xs text-slate-500">Filter courses</p>
      </div>

      <div className="relative">
        {/* Soft edge fade — tuned for glass backgrounds */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-white/60 via-white/20 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-white/60 via-white/20 to-transparent" />

        {/* Horizontal scroll row */}
        <div className="no-scrollbar flex items-center gap-2 overflow-x-auto overflow-y-visible py-1 pr-2">
          {items.map((item) => (
            <CategoryItem
              key={item.id}
              label={item.name}
              icon={iconMap[item.name] ?? FcMenu}
              value={item.id}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

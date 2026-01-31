import Link from "next/link";
import Image from "next/image";
import { BookOpen, ArrowUpRight } from "lucide-react";

import { IconBadge } from "@/components/icon-badge";
import { formatPrice } from "@/lib/format";
import { CourseProgress } from "@/components/course-progress";

interface CourseCardProps {
  id: string;
  title: string;
  imageUrl: string;
  chaptersLength: number;
  price: number;
  progress: number | null;
  category: string;
}

export const CourseCard = ({
  id,
  title,
  imageUrl,
  chaptersLength,
  price,
  progress,
  category,
}: CourseCardProps) => {
  const isCompleted = progress === 100;

  return (
    <Link href={`/courses/${id}`} className="group block focus:outline-none">
      <div
        className={[
          "relative h-full overflow-hidden rounded-2xl border border-slate-200/60",
          "bg-white/70 backdrop-blur-md",
          "shadow-[0_1px_1px_rgba(15,23,42,0.04),0_10px_24px_rgba(15,23,42,0.06)]",
          "transition-all duration-300 ease-out",
          "hover:-translate-y-1 hover:shadow-[0_1px_1px_rgba(15,23,42,0.05),0_18px_40px_rgba(15,23,42,0.10)]",
          "hover:border-slate-200",
          "hover:ring-2 hover:ring-sky-200/60 hover:ring-offset-0",
          "group-focus-visible:ring-2 group-focus-visible:ring-sky-300/70",
        ].join(" ")}
      >
        {/* subtle aurora edge glow on hover */}
        <div className="pointer-events-none absolute -inset-24 opacity-0 transition duration-300 group-hover:opacity-100">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(14,165,233,0.22),transparent_55%),radial-gradient(circle_at_70%_40%,rgba(168,85,247,0.18),transparent_60%)]" />
        </div>

        {/* Media */}
        <div className="relative aspect-video w-full overflow-hidden bg-slate-100">
          <Image
            fill
            src={imageUrl}
            alt={title}
            className="object-cover transition duration-500 ease-out group-hover:scale-[1.04]"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          />

          {/* top-right micro badge (progress or price hint) */}
          <div className="absolute right-3 top-3">
            {progress !== null ? (
              <span
                className={[
                  "rounded-full px-2.5 py-1 text-[11px] font-semibold",
                  "border border-slate-200/60 backdrop-blur",
                  isCompleted
                    ? "bg-emerald-600 text-white border-emerald-600"
                    : "bg-white/70 text-slate-800",
                ].join(" ")}
              >
                {isCompleted ? "Completed" : `${Math.round(progress)}%`}
              </span>
            ) : (
              <span className="rounded-full bg-white/70 px-2.5 py-1 text-[11px] font-semibold text-slate-800 border border-slate-200/60 backdrop-blur">
                {formatPrice(price)}
              </span>
            )}
          </div>

          {/* soft gradient */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
        </div>

        {/* Content */}
        <div className="relative flex flex-col gap-2 p-4">
          {/* Category + affordance */}
          <div className="flex items-center justify-between gap-2">
            <div className="w-fit rounded-full border border-slate-200/60 bg-white/60 px-2.5 py-1 text-[11px] font-medium text-slate-700 backdrop-blur">
              {category}
            </div>

            <div className="flex items-center gap-1 text-xs font-medium text-slate-500 opacity-0 transition group-hover:opacity-100">
              Open <ArrowUpRight className="h-3.5 w-3.5" />
            </div>
          </div>

          {/* Title */}
          <div className="line-clamp-2 text-[15px] font-semibold leading-snug text-slate-900 transition-colors group-hover:text-sky-700">
            {title}
          </div>

          {/* Meta */}
          <div className="mt-1 flex items-center gap-2 text-xs text-slate-600">
            <div className="flex items-center gap-1.5">
              <IconBadge size="sm" icon={BookOpen} />
              <span>
                {chaptersLength} {chaptersLength === 1 ? "chapter" : "chapters"}
              </span>
            </div>
            <span className="text-slate-300">•</span>
            <span className="text-slate-500">Self-paced</span>
          </div>

          {/* Footer */}
          <div className="mt-3">
            {progress !== null ? (
              <CourseProgress
                size="sm"
                value={progress}
                variant={isCompleted ? "success" : "default"}
              />
            ) : (
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-slate-900">
                  {formatPrice(price)}
                </p>
                <span className="rounded-full border border-slate-200/70 bg-white/50 px-2.5 py-1 text-xs font-medium text-slate-700 backdrop-blur transition group-hover:border-sky-200/70 group-hover:bg-sky-50/70 group-hover:text-sky-700">
                  View →
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
};

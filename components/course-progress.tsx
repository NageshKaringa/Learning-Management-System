import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

interface CourseProgressProps {
  value: number;
  variant?: "default" | "success";
  size?: "default" | "sm";
}

const textColor = {
  default: "text-sky-700",
  success: "text-emerald-700",
};

const labelSize = {
  default: "text-sm",
  sm: "text-xs",
};

export const CourseProgress = ({
  value,
  variant = "default",
  size = "default",
}: CourseProgressProps) => {
  const pct = Math.round(value);

  return (
    <div className="space-y-2">
      {/* Header */}
      <div className="flex items-center justify-between">
        <span
          className={cn(
            "font-medium tracking-tight text-slate-600",
            labelSize[size]
          )}
        >
          Progress
        </span>

        <span
          className={cn(
            "rounded-full px-2 py-0.5 font-semibold",
            "bg-white/60 backdrop-blur border border-slate-200/60",
            textColor[variant],
            labelSize[size]
          )}
        >
          {pct}%
        </span>
      </div>

      {/* Bar container */}
      <div className="rounded-full bg-white/50 backdrop-blur p-1 border border-slate-200/60">
        <Progress className="h-2" value={value} variant={variant} />
      </div>

      {/* Footer text */}
      <p
        className={cn(
          "text-slate-500",
          labelSize[size]
        )}
      >
        {pct === 100 ? "Completed" : "Keep going — you’re doing great"}
      </p>
    </div>
  );
};

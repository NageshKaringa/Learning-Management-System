import { LucideIcon } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva("inline-flex items-center justify-center rounded-full", {
  variants: {
    variant: {
      default: "bg-sky-100 text-sky-700",
      success: "bg-emerald-100 text-emerald-700",
    },
    size: {
      default: "h-9 w-9",
      sm: "h-6 w-6",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "default",
  },
});

const iconVariants = cva("", {
  variants: {
    size: {
      default: "h-5 w-5",
      sm: "h-3.5 w-3.5",
    },
  },
  defaultVariants: {
    size: "default",
  },
});

type BadgeVariantProps = VariantProps<typeof badgeVariants>;
type IconVariantProps = VariantProps<typeof iconVariants>;

interface IconBadgeProps extends BadgeVariantProps, IconVariantProps {
  icon: LucideIcon;
}

export const IconBadge = ({ icon: Icon, variant, size }: IconBadgeProps) => {
  return (
    <span className={cn(badgeVariants({ variant, size }))}>
      <Icon className={cn(iconVariants({ size }))} />
    </span>
  );
};

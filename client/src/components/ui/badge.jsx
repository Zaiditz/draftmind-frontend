import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex h-5 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-full border px-2 py-0.5 text-[0.65rem] font-semibold whitespace-nowrap transition-all",
  {
    variants: {
      variant: {
        default:     "pill-gold",
        secondary:   "pill-ink",
        outline:     "border-[var(--canvas-border)] text-[var(--ink-3)]",
        destructive: "bg-red-50 border-red-200 text-red-600",
      },
    },
    defaultVariants: { variant: "default" },
  }
);

function Badge({ className, variant = "default", ...props }) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };

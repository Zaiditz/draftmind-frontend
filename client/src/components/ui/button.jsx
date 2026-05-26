import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center rounded-lg border font-medium whitespace-nowrap transition-all outline-none disabled:pointer-events-none disabled:opacity-40 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:     "btn-primary border-transparent",
        outline:     "btn-outline",
        secondary:   "bg-[var(--canvas-2)] border-[var(--canvas-border)] text-[var(--ink-2)] hover:bg-[var(--canvas-3)]",
        ghost:       "border-transparent text-[var(--ink-3)] hover:bg-[var(--canvas-2)] hover:text-[var(--ink)]",
        destructive: "bg-red-50 border-red-200 text-red-600 hover:bg-red-100",
        link:        "border-transparent text-[var(--gold)] underline-offset-4 hover:underline",
      },
      size: {
        default: "h-9 gap-1.5 px-4 text-sm",
        sm:      "h-7 px-3 text-xs",
        lg:      "h-11 px-6 text-base",
        icon:    "size-9",
        "icon-sm": "size-7",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  }
);

function Button({ className, variant = "default", size = "default", ...props }) {
  return (
    <button
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };

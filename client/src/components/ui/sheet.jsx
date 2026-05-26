import { cn } from "@/lib/utils";
import { X } from "lucide-react";

function Sheet({ open, onOpenChange, children }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50">
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm"
        onClick={() => onOpenChange && onOpenChange(false)}
      />
      {children}
    </div>
  );
}

function SheetContent({ className, side = "right", children, onClose, ...props }) {
  const sideClass = {
    right: "right-0 top-0 h-full w-80",
    left:  "left-0 top-0 h-full w-80",
    top:   "top-0 left-0 right-0",
    bottom:"bottom-0 left-0 right-0",
  }[side];

  return (
    <div
      data-slot="sheet-content"
      className={cn(
        "fixed z-50 p-6",
        "bg-[var(--bg-surface)] border-[var(--glass-border)] border backdrop-blur-2xl",
        sideClass, className
      )}
      {...props}
    >
      <button
        onClick={onClose}
        className="absolute right-4 top-4 rounded-lg p-1.5 text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--glass-hover)] transition-all"
      >
        <X className="size-4" />
      </button>
      {children}
    </div>
  );
}

function SheetHeader({ className, ...props }) {
  return <div className={cn("flex flex-col gap-1 mb-4", className)} {...props} />;
}

function SheetTitle({ className, ...props }) {
  return (
    <h2
      style={{ fontFamily: "'Playfair Display',serif" }}
      className={cn("text-lg font-bold text-[var(--text-primary)]", className)}
      {...props}
    />
  );
}

function SheetDescription({ className, ...props }) {
  return <p className={cn("text-sm text-[var(--text-muted)]", className)} {...props} />;
}

export { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription };

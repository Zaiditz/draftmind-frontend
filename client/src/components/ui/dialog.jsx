import { cn } from "@/lib/utils";
import { X } from "lucide-react";
import { useEffect } from "react";

function Dialog({ open, onOpenChange, children }) {
  useEffect(() => {
    const handleEsc = (e) => { if (e.key === "Escape" && onOpenChange) onOpenChange(false); };
    if (open) document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, [open, onOpenChange]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm"
        onClick={() => onOpenChange && onOpenChange(false)}
      />
      {children}
    </div>
  );
}

function DialogContent({ className, children, ...props }) {
  return (
    <div
      data-slot="dialog-content"
      className={cn(
        "glass relative z-50 w-full max-w-lg rounded-2xl p-6 shadow-xl",
        "border border-[var(--glass-border)]",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

function DialogHeader({ className, ...props }) {
  return <div data-slot="dialog-header" className={cn("flex flex-col gap-1 mb-4", className)} {...props} />;
}

function DialogTitle({ className, ...props }) {
  return (
    <h2
      data-slot="dialog-title"
      style={{ fontFamily: "'Playfair Display',serif" }}
      className={cn("text-xl font-bold text-[var(--text-primary)]", className)}
      {...props}
    />
  );
}

function DialogDescription({ className, ...props }) {
  return <p data-slot="dialog-description" className={cn("text-sm text-[var(--text-muted)]", className)} {...props} />;
}

function DialogFooter({ className, ...props }) {
  return <div data-slot="dialog-footer" className={cn("flex justify-end gap-3 mt-6", className)} {...props} />;
}

function DialogClose({ className, onClick, ...props }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "absolute right-4 top-4 rounded-lg p-1.5 text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--glass-hover)] transition-all",
        className
      )}
      {...props}
    >
      <X className="size-4" />
    </button>
  );
}

export { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose };

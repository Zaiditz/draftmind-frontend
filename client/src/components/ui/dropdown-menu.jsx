import { cn } from "@/lib/utils";
import { useState, useRef, useEffect } from "react";
import { Check, ChevronRight } from "lucide-react";

function DropdownMenu({ children }) {
  const [open, setOpen] = useState(false);
  const ref = useRef();

  useEffect(() => {
    const handle = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", handle);
    return () => document.removeEventListener("mousedown", handle);
  }, []);

  return (
    <div ref={ref} className="relative inline-block">
      {typeof children === "function" ? children({ open, setOpen }) : children}
    </div>
  );
}

function DropdownMenuTrigger({ className, asChild, onClick, children, ...props }) {
  return (
    <div className={cn("cursor-pointer", className)} onClick={onClick} {...props}>
      {children}
    </div>
  );
}

function DropdownMenuContent({ className, open, children, ...props }) {
  if (!open) return null;
  return (
    <div
      className={cn(
        "absolute right-0 top-full mt-2 z-50 min-w-[160px] rounded-xl overflow-hidden",
        "bg-[var(--bg-elevated)] border border-[var(--glass-border)] shadow-2xl backdrop-blur-2xl",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

function DropdownMenuItem({ className, children, ...props }) {
  return (
    <div
      className={cn(
        "flex items-center gap-2 px-3 py-2 text-sm text-[var(--text-secondary)] cursor-pointer transition-all",
        "hover:bg-[var(--glass-hover)] hover:text-[var(--text-primary)]",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

function DropdownMenuSeparator({ className, ...props }) {
  return <div className={cn("h-px bg-[var(--glass-border)] my-1", className)} {...props} />;
}

function DropdownMenuLabel({ className, ...props }) {
  return (
    <div
      className={cn("px-3 py-1.5 text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider", className)}
      {...props}
    />
  );
}

export {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuLabel,
};

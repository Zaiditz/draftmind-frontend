import { cn } from "@/lib/utils";

function Input({ className, type, ...props }) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn("form-input h-9 w-full px-3 py-1 text-sm", className)}
      {...props}
    />
  );
}
export { Input };

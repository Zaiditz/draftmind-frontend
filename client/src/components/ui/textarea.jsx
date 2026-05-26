import { cn } from "@/lib/utils";

function Textarea({ className, ...props }) {
  return (
    <textarea
      data-slot="textarea"
      className={cn("form-input flex min-h-20 w-full resize-none px-3 py-2 text-sm", className)}
      {...props}
    />
  );
}
export { Textarea };

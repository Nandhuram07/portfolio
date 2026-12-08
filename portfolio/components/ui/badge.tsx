import { cn } from "@/lib/utils";
export function Badge({ className, ...p }: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn("inline-flex items-center rounded-full border border-line bg-card/60 px-3 py-1 font-mono text-xs text-muted transition-colors hover:border-accent/60 hover:text-fg", className)}
      {...p}
    />
  );
}

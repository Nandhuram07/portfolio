import { cn } from "@/lib/utils";
export function Card({ className, ...p }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("rounded-3xl border border-line bg-card/70 shadow-[0_1px_0_0_rgb(var(--fg)/0.04)_inset,0_30px_60px_-30px_rgb(0_0_0/0.35)] backdrop-blur-xl", className)}
      {...p}
    />
  );
}

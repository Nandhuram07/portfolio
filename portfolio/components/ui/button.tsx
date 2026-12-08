import { cva } from "class-variance-authority";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-all duration-300 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-accent text-bg shadow-[0_10px_30px_-10px_rgb(var(--accent)/0.7)] hover:-translate-y-0.5 hover:shadow-[0_14px_36px_-10px_rgb(var(--accent)/0.9)]",
        outline: "border border-line bg-card/60 backdrop-blur hover:border-accent hover:text-accent",
        ghost: "hover:bg-line/50",
      },
      size: { default: "h-11 px-6", sm: "h-9 px-4", icon: "h-9 w-9" },
    },
    defaultVariants: { variant: "default", size: "default" },
  }
);

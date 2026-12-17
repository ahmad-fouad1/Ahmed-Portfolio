import clsx from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

const variants = {
  primary:
    "bg-primary text-primary-foreground shadow-xs hover:bg-primary/90 active:translate-y-[0.5px]",
  outline:
    "bg-card text-foreground border border-border shadow-xs hover:border-border-strong hover:bg-muted/55 active:translate-y-[0.5px]",
  accent:
    "bg-accent text-accent-foreground shadow-xs hover:bg-accent/90 active:translate-y-[0.5px]",
  soft:
    "bg-accent-soft text-accent border border-accent-border/80 hover:bg-accent-soft/80 hover:border-accent/40 active:translate-y-[0.5px]",
  ghost:
    "bg-transparent text-muted-foreground hover:bg-muted/65 hover:text-foreground",
}

const sizes = {
  sm: "h-9 px-3.5 text-[13px]",
  md: "h-10 px-[1.125rem] py-2.5 text-[13.5px]",
}

export default function Button({
  as = "button",
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}) {
  const Tag = as
  return (
    <Tag
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-lg px-4 font-medium tracking-tight transition-all duration-200 disabled:pointer-events-none disabled:opacity-50",
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    >
      {children}
    </Tag>
  )
}

import { cn } from "./Button.jsx"

const tones = {
  default:
    "border-border/90 bg-muted/70 text-foreground/80 hover:border-border-strong",
  solid:
    "border-transparent bg-primary text-primary-foreground",
  accent:
    "border-accent-border bg-accent-soft text-accent",
}

export default function Badge({ children, tone = "default", className, ...props }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border px-2.5 py-0.5 font-mono text-[11px] font-medium leading-5 tracking-tight transition-colors duration-150",
        tones[tone],
        className,
      )}
      {...props}
    >
      {children}
    </span>
  )
}

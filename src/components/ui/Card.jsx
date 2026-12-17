import { cn } from "./Button.jsx"

export default function Card({ as = "div", className, children, ...props }) {
  const Tag = as
  return (
    <Tag
      className={cn(
        "rounded-xl border border-border bg-card text-card-foreground shadow-soft transition-all duration-200",
        className,
      )}
      {...props}
    >
      {children}
    </Tag>
  )
}

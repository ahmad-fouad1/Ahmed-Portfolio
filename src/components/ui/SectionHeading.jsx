import { cn } from "./Button.jsx"

export default function SectionHeading({ label, title, description, className }) {
  return (
    <div className={cn("flex flex-col gap-3", className)}>
      {label ? (
        <div className="flex items-center gap-2.5">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
          <span className="label-mono text-accent">{label}</span>
        </div>
      ) : null}
      <h2 className="max-w-2xl text-pretty text-2xl font-bold tracking-[-0.02em] text-foreground sm:text-[1.875rem] sm:leading-[1.2]">
        {title}
      </h2>
      {description ? (
        <p className="max-w-2xl text-pretty text-[15px] leading-relaxed text-muted-foreground">{description}</p>
      ) : null}
    </div>
  )
}

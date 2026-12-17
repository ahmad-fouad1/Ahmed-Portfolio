import { Sparkles } from "lucide-react"
import SectionHeading from "../ui/SectionHeading.jsx"
import Badge from "../ui/Badge.jsx"
import Card from "../ui/Card.jsx"
import { skillGroups, aiTools } from "../../data/skills.js"

export default function Skills() {
  return (
    <section id="skills" className="border-t border-border/80 bg-muted/25">
      <div className="mx-auto max-w-content px-5 py-20 sm:px-8 sm:py-24">
        <SectionHeading
          label="02 — Skills"
          title="Competencies, grouped by what they let me build."
          description="Tools are listed where I have used them on a project or in a competition — not where I have only read the docs."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {skillGroups.map((group, index) => (
            <Card
              key={group.id}
              className="flex flex-col gap-4 p-6 hover:border-accent-border hover:shadow-card-hover"
            >
              <div className="flex items-start justify-between gap-4 border-b border-border/80 pb-3.5">
                <div className="flex flex-col gap-1">
                  <h3 className="text-base font-bold tracking-tight text-foreground">{group.title}</h3>
                  <p className="text-[13px] leading-relaxed text-muted-foreground">{group.note}</p>
                </div>
                <span className="inline-flex h-7 items-center rounded-md border border-accent-border/80 bg-accent-soft px-2 font-mono text-[11px] font-medium text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item}>
                    <Badge className="hover:border-accent-border hover:bg-accent-soft/70 hover:text-accent">
                      {item}
                    </Badge>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>

        <Card className="mt-12 overflow-hidden">
          <div className="flex flex-col gap-2 border-b border-border bg-accent-soft/45 px-6 py-6 sm:px-8">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-accent">
              <Sparkles className="h-3.5 w-3.5 text-accent" />
              AI tools I use
            </span>
            <h3 className="text-pretty text-xl font-bold tracking-tight text-foreground sm:text-2xl">
              The stack I reach for when the problem is an AI problem.
            </h3>
            <p className="max-w-2xl text-[13.5px] leading-relaxed text-muted-foreground">
              Each of these has been used inside a shipped project, an internship deliverable, or a verified public
              repository.
            </p>
          </div>

          <ul className="grid divide-y divide-border sm:grid-cols-2 sm:divide-y-0">
            {aiTools.map((tool, idx) => (
              <li
                key={tool.name}
                className="flex flex-col gap-1.5 border-border px-6 py-5 sm:px-8 sm:[&:nth-child(odd)]:border-r sm:[&:nth-child(-n+6)]:border-b"
              >
                <div className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  <span className="font-mono text-[13px] font-semibold tracking-tight text-foreground">
                    {tool.name}
                  </span>
                </div>
                <span className="pl-3.5 text-[13.5px] leading-relaxed text-muted-foreground">{tool.use}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </section>
  )
}

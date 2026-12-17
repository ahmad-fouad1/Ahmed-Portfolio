import { useMemo, useState } from "react"
import { ArrowUpRight } from "lucide-react"
import SectionHeading from "../ui/SectionHeading.jsx"
import Card from "../ui/Card.jsx"
import Badge from "../ui/Badge.jsx"
import { GithubIcon } from "../ui/BrandIcons.jsx"
import { projects, categories } from "../../data/projects.js"
import { cn } from "../ui/Button.jsx"

export default function Projects() {
  const [filter, setFilter] = useState("all")

  const visible = useMemo(
    () => (filter === "all" ? projects : projects.filter((project) => project.category === filter)),
    [filter],
  )

  const countFor = (id) => (id === "all" ? projects.length : projects.filter((p) => p.category === id).length)

  return (
    <section id="projects" className="border-t border-border/80">
      <div className="mx-auto max-w-content px-5 py-20 sm:px-8 sm:py-24">
        <SectionHeading
          label="03 — Projects"
          title="Selected work & repository evidence."
          description="Production platforms, LLM/RAG architectures, computer vision pipelines, and applied ML research — with key technical decisions and verified outcomes."
        />

        <div
          className="mt-9 inline-flex flex-wrap gap-1.5 rounded-xl border border-border bg-muted/60 p-1.5"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {categories.map((category) => {
            const isActive = filter === category.id
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setFilter(category.id)}
                className={cn(
                  "inline-flex items-center gap-2 rounded-lg px-3.5 py-1.5 text-[13px] font-medium transition-all duration-200",
                  isActive
                    ? "bg-card text-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {category.label}
                <span
                  className={cn(
                    "inline-flex h-5 min-w-[1.25rem] items-center justify-center rounded px-1.5 font-mono text-[11px]",
                    isActive
                      ? "bg-accent-soft font-medium text-accent"
                      : "bg-background/80 text-subtle-foreground",
                  )}
                >
                  {countFor(category.id)}
                </span>
              </button>
            )
          })}
        </div>

        <div className="mt-9 grid gap-6 sm:grid-cols-2">
          {visible.map((project) => (
            <Card
              as="article"
              key={project.id}
              className="group relative flex flex-col overflow-hidden hover:-translate-y-0.5 hover:border-accent-border hover:shadow-card-hover"
            >
              <span
                aria-hidden="true"
                className="h-0.5 w-full bg-gradient-to-r from-accent/65 via-accent/20 to-transparent opacity-75 transition-opacity duration-200 group-hover:opacity-100"
              />

              {project.image ? (
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={`${project.title} interface`}
                  className="aspect-[16/9] w-full border-b border-border object-cover"
                  loading="lazy"
                />
              ) : null}

              <div className="flex flex-1 flex-col gap-4 p-6 sm:p-7">
                <div className="flex items-start justify-between gap-3">
                  <span className="inline-flex items-center rounded-md border border-border/90 bg-muted/65 px-2.5 py-0.5 font-mono text-[11px] font-medium text-muted-foreground">
                    {project.context}
                  </span>
                  <span className="font-mono text-[11px] font-medium text-subtle-foreground">
                    {project.year}
                  </span>
                </div>

                <h3 className="text-pretty text-[1.075rem] font-bold leading-snug tracking-tight text-foreground transition-colors group-hover:text-accent">
                  {project.title}
                </h3>

                <p className="text-[13.5px] leading-relaxed text-muted-foreground">{project.description}</p>

                {project.decision ? (
                  <div className="flex flex-col gap-2.5 rounded-xl border border-border/90 bg-background/85 p-4 text-[13px] leading-relaxed">
                    <div>
                      <span className="mb-1 inline-block font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-foreground">
                        Technical decision
                      </span>
                      <p className="text-muted-foreground">{project.decision}</p>
                    </div>
                    {project.outcome ? (
                      <div className="border-t border-border/75 pt-2.5">
                        <span className="mb-1 inline-block font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-accent">
                          Outcome
                        </span>
                        <p className="text-muted-foreground">{project.outcome}</p>
                      </div>
                    ) : null}
                  </div>
                ) : null}

                <ul className="flex flex-col gap-1.5 pt-0.5">
                  {project.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-center gap-2.5 font-mono text-[11.5px] text-foreground/85"
                    >
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                      {highlight}
                    </li>
                  ))}
                </ul>

                <ul className="mt-auto flex flex-wrap gap-1.5 pt-2">
                  {project.tags.map((tag) => (
                    <li key={tag}>
                      <Badge>{tag}</Badge>
                    </li>
                  ))}
                </ul>

                <div className="flex items-center gap-3 border-t border-border/80 pt-4">
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-accent-border bg-accent-soft px-3 py-1.5 text-[12.5px] font-medium text-accent transition-all duration-200 hover:bg-accent hover:text-accent-foreground"
                    >
                      Live demo
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : null}
                  {project.repoUrl ? (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-border bg-muted/45 px-3 py-1.5 text-[12.5px] font-medium text-foreground/85 transition-all duration-200 hover:border-accent-border hover:bg-accent-soft hover:text-accent"
                    >
                      <GithubIcon className="h-3.5 w-3.5" />
                      View repository
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
                    </a>
                  ) : null}
                </div>
              </div>
            </Card>
          ))}
        </div>

        {visible.length === 0 ? (
          <p className="mt-8 text-sm text-muted-foreground">No projects in this category yet.</p>
        ) : null}
      </div>
    </section>
  )
}

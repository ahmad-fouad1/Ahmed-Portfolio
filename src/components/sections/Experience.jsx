import { Award, Briefcase, CheckCircle2, GraduationCap } from "lucide-react"
import SectionHeading from "../ui/SectionHeading.jsx"
import Badge from "../ui/Badge.jsx"
import Card from "../ui/Card.jsx"
import { experience, education, certifications } from "../../data/experience.js"

function TimelineItem({ item, isLast }) {
  return (
    <li className="relative pl-8 sm:pl-9">
      {!isLast ? (
        <span className="absolute left-[5px] top-5 h-full w-px bg-border" aria-hidden="true" />
      ) : null}
      <span
        className="absolute left-0 top-2.5 h-[11px] w-[11px] rounded-full bg-accent ring-4 ring-accent-soft"
        aria-hidden="true"
      />

      <div className="pb-8 last:pb-0">
        <Card className="flex flex-col gap-3 p-5 hover:border-accent-border sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center rounded-md border border-border/90 bg-muted/65 px-2.5 py-0.5 font-mono text-[11px] font-medium uppercase tracking-[0.11em] text-muted-foreground">
              {item.location ? `${item.period} · ${item.location}` : item.period}
            </span>
          </div>

          <div className="flex flex-col gap-0.5">
            <h4 className="text-pretty text-[15.5px] font-bold tracking-tight text-foreground">
              {item.role || item.degree}
            </h4>
            <span className="text-[13.5px] font-medium text-accent">{item.org}</span>
          </div>

          {item.points?.length ? (
            <ul className="mt-0.5 flex flex-col gap-2">
              {item.points.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-muted-foreground"
                >
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/70"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          ) : null}

          {item.tags?.length ? (
            <ul className="mt-1 flex flex-wrap gap-1.5 border-t border-border/70 pt-3">
              {item.tags.map((tag) => (
                <li key={tag}>
                  <Badge>{tag}</Badge>
                </li>
              ))}
            </ul>
          ) : null}
        </Card>
      </div>
    </li>
  )
}

function Block({ Icon, title, children }) {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-3 border-b border-border pb-3.5">
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-accent-border bg-accent-soft text-accent">
          <Icon className="h-4 w-4" />
        </span>
        <h3 className="text-base font-bold tracking-tight text-foreground">{title}</h3>
      </div>
      {children}
    </div>
  )
}

export default function Experience() {
  return (
    <section id="experience" className="border-t border-border/80 bg-muted/25">
      <div className="mx-auto max-w-content px-5 py-20 sm:px-8 sm:py-24">
        <SectionHeading
          label="04 — Track record"
          title="Experience, education and certifications."
          description="Production engineering, technical training programs, and academic qualifications."
        />

        <div className="mt-12 grid gap-12 lg:grid-cols-[1.45fr_1fr] lg:gap-14">
          <Block Icon={Briefcase} title="Professional Experience">
            <ol className="flex flex-col">
              {experience.map((item, index) => (
                <TimelineItem key={item.id} item={item} isLast={index === experience.length - 1} />
              ))}
            </ol>
          </Block>

          <div className="flex flex-col gap-12">
            <Block Icon={GraduationCap} title="Education">
              <ol className="flex flex-col">
                {education.map((item, index) => (
                  <TimelineItem key={item.id} item={item} isLast={index === education.length - 1} />
                ))}
              </ol>
            </Block>

            <Block Icon={Award} title="Certifications">
              <Card className="overflow-hidden">
                <ul className="divide-y divide-border">
                  {certifications.map((cert) => (
                    <li
                      key={cert.id}
                      className="flex items-start gap-3 p-4 transition-colors hover:bg-muted/35 sm:px-5"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                      <div className="flex flex-col gap-0.5">
                        <span className="text-[13.5px] font-semibold leading-snug tracking-tight text-foreground">
                          {cert.name}
                        </span>
                        <span className="font-mono text-[11px] text-subtle-foreground">{cert.issuer}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </Card>
            </Block>

            <Card className="border-accent-border/90 bg-accent-soft/55 p-5 sm:p-6">
              <p className="text-[13.5px] leading-relaxed text-foreground/90">
                <span className="font-display font-bold text-accent">Currently:</span> Forward Deployed Engineer at
                Alosra Pharmacies and senior Computer Science (Intelligent Systems) undergraduate at Alexandria
                University (Class of 2027).
              </p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}

import { ArrowDown, FileText, Mail, MapPin } from "lucide-react"
import Button from "../ui/Button.jsx"
import Card from "../ui/Card.jsx"
import { GithubIcon, LinkedinIcon } from "../ui/BrandIcons.jsx"
import { profile } from "../../data/profile.js"

const stats = [
  { value: "3.18", label: "CGPA / 4.00" },
  { value: "0.91", label: "Hybrid RAG Recall@5" },
  { value: "9-Agent", label: "Agentic RAG pipeline" },
  { value: "10+", label: "Public code repos" },
]

export default function Hero() {
  const scrollTo = (event, id) => {
    event.preventDefault()
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  return (
    <section id="top" className="relative overflow-hidden border-b border-border/80">
      <div
        aria-hidden="true"
        className="hero-backdrop pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black_55%,transparent_100%)]"
      />

      <div className="relative mx-auto max-w-content px-5 pb-16 pt-12 sm:px-8 sm:pb-24 sm:pt-20">
        <div className="animate-fade-up">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.13em] text-foreground/85 shadow-xs">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-50" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
              </span>
              Open to AI / ML &amp; Forward-Deployed Engineering roles
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-muted/65 px-3 py-1.5 font-mono text-[11px] tracking-tight text-muted-foreground">
              <MapPin className="h-3 w-3 text-accent" />
              {profile.location}
            </span>
          </div>

          <h1 className="mt-8 max-w-3xl text-balance text-3xl font-bold leading-[1.16] tracking-[-0.025em] text-foreground sm:text-[2.85rem] sm:leading-[1.12]">
            {profile.name}{" "}
            <span className="text-accent">— {profile.role}.</span>
            <span className="mt-3 block text-xl font-semibold leading-[1.35] tracking-[-0.015em] text-muted-foreground sm:text-[1.65rem]">
              I build and deploy practical AI systems: multi-agent RAG pipelines, quantized LLM services, computer
              vision tools, and containerized production platforms.
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-pretty text-[15.5px] leading-[1.7] text-muted-foreground">
            Senior B.Sc. Computer Science (Intelligent Systems) student at Alexandria University (2023 – 2027) and{" "}
            <span className="font-medium text-foreground">Forward Deployed Engineer at Alosra Pharmacies</span>,
            shipping end-to-end AI workflows and full-stack software on Linux VPS with Docker and GitHub Actions CI/CD.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Button as="a" href="#projects" onClick={(event) => scrollTo(event, "projects")}>
              View projects
              <ArrowDown className="h-4 w-4" />
            </Button>
            <Button as="a" variant="outline" href="#contact" onClick={(event) => scrollTo(event, "contact")}>
              <Mail className="h-4 w-4 text-accent" />
              Get in touch
            </Button>
            <Button
              as="a"
              variant="soft"
              href={profile.resumeUrl}
              download="Ahmed_M_Fouad - Resume.pdf"
              target="_blank"
              rel="noreferrer"
            >
              <FileText className="h-4 w-4" />
              Résumé-download
            </Button>

            <div className="ml-0 flex items-center gap-2 sm:ml-2 sm:border-l sm:border-border sm:pl-4">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground shadow-xs transition-all duration-200 hover:border-accent-border hover:bg-accent-soft hover:text-accent"
              >
                <GithubIcon className="h-4 w-4" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground shadow-xs transition-all duration-200 hover:border-accent-border hover:bg-accent-soft hover:text-accent"
              >
                <LinkedinIcon className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <dl className="mt-14 grid grid-cols-2 gap-3.5 sm:mt-16 sm:grid-cols-4 sm:gap-4">
          {stats.map((stat, idx) => (
            <Card
              key={stat.label}
              className="relative flex flex-col gap-1.5 overflow-hidden p-5 hover:border-accent-border"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-accent/70 via-accent/30 to-transparent"
              />
              <span className="font-mono text-[10px] font-medium text-subtle-foreground">
                0{idx + 1}
              </span>
              <dd className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-[1.7rem]">
                {stat.value}
              </dd>
              <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                {stat.label}
              </dt>
            </Card>
          ))}
        </dl>
      </div>
    </section>
  )
}

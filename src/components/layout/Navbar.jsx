import { useEffect, useState } from "react"
import { FileText, Menu, X } from "lucide-react"
import { profile, navLinks } from "../../data/profile.js"
import { cn } from "../ui/Button.jsx"

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState("about")
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActive(visible.target.id)
      },
      { rootMargin: "-42% 0px -50% 0px", threshold: [0, 0.25, 0.5, 1] },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const go = (event, id) => {
    event.preventDefault()
    setOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  const initials = profile.name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-all duration-300",
        scrolled
          ? "border-border/90 bg-background/90 shadow-xs backdrop-blur-md"
          : "border-transparent bg-background/80 backdrop-blur-sm",
      )}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-[4.25rem] max-w-content items-center justify-between gap-6 px-5 sm:px-8"
      >
        <a
          href="#top"
          onClick={(event) => go(event, "top")}
          className="group flex items-center gap-3"
        >
          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-accent-border bg-accent-soft font-display text-xs font-bold tracking-tight text-accent transition-colors duration-200 group-hover:bg-accent group-hover:text-accent-foreground">
            {initials}
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-display text-sm font-bold tracking-tight text-foreground">
              {profile.name}
            </span>
            <span className="font-mono text-[11px] tracking-tight text-subtle-foreground">
              {profile.role}
            </span>
          </span>
        </a>

        <ul className="hidden items-center gap-1 rounded-xl border border-border/80 bg-muted/55 p-1 md:flex">
          {navLinks.map((link) => {
            const isActive = active === link.id
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={(event) => go(event, link.id)}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "inline-flex items-center rounded-lg px-3.5 py-1.5 text-[13px] font-medium transition-all duration-200",
                    isActive
                      ? "bg-card text-foreground shadow-xs"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {link.label}
                </a>
              </li>
            )
          })}
        </ul>

        <div className="hidden md:block">
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-9 items-center gap-2 rounded-lg border border-accent-border bg-accent-soft px-3.5 text-[13px] font-medium text-accent shadow-xs transition-all duration-200 hover:bg-accent hover:text-accent-foreground"
          >
            <FileText className="h-3.5 w-3.5" />
            Résumé
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card text-foreground shadow-xs transition-colors hover:bg-muted/60 md:hidden"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        </button>
      </nav>

      {open ? (
        <div id="mobile-menu" className="border-t border-border bg-card/95 shadow-soft backdrop-blur-md md:hidden">
          <ul className="mx-auto flex max-w-content flex-col px-5 py-3 sm:px-8">
            {navLinks.map((link, index) => (
              <li key={link.id} className="border-b border-border/70 last:border-b-0">
                <a
                  href={`#${link.id}`}
                  onClick={(event) => go(event, link.id)}
                  className={cn(
                    "flex items-center justify-between py-3 text-sm font-medium transition-colors",
                    active === link.id ? "text-accent" : "text-foreground hover:text-accent",
                  )}
                >
                  {link.label}
                  <span className="font-mono text-[11px] text-subtle-foreground">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </a>
              </li>
            ))}
            <li className="pt-3">
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-accent-border bg-accent-soft py-2.5 text-sm font-medium text-accent transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                <FileText className="h-4 w-4" />
                Download résumé
              </a>
            </li>
          </ul>
        </div>
      ) : null}
    </header>
  )
}

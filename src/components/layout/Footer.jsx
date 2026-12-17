import { Mail, Phone } from "lucide-react"
import { profile } from "../../data/profile.js"
import { GithubIcon, LinkedinIcon, WhatsappIcon } from "../ui/BrandIcons.jsx"

const socials = [
  { label: "GitHub", href: profile.github, Icon: GithubIcon },
  { label: "LinkedIn", href: profile.linkedin, Icon: LinkedinIcon },
  { label: "WhatsApp", href: `https://wa.me/${profile.whatsapp}`, Icon: WhatsappIcon },
  { label: "Email", href: `mailto:${profile.email}`, Icon: Mail },
  { label: "Phone", href: `tel:${profile.phone.replace(/\s/g, "")}`, Icon: Phone },
]

export default function Footer() {
  const initials = profile.name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")

  return (
    <footer className="border-t border-border bg-card/75">
      <div className="mx-auto flex max-w-content flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-accent-border bg-accent-soft font-display text-[11px] font-bold text-accent">
            {initials}
          </span>
          <div className="flex flex-col gap-0.5">
            <span className="font-display text-sm font-bold tracking-tight text-foreground">
              {profile.name}
            </span>
            <span className="font-mono text-[11px] tracking-tight text-subtle-foreground">
              {profile.role} · {profile.location}
            </span>
          </div>
        </div>

        <ul className="flex items-center gap-2">
          {socials.map(({ label, href, Icon }) => (
            <li key={label}>
              <a
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noreferrer" : undefined}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-background text-muted-foreground shadow-xs transition-all duration-200 hover:border-accent-border hover:bg-accent-soft hover:text-accent"
              >
                <Icon className="h-4 w-4" />
                <span className="sr-only">{label}</span>
              </a>
            </li>
          ))}
        </ul>

        <p className="font-mono text-[11px] text-subtle-foreground">
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

import { useState } from "react"
import { ArrowUpRight, Check, CircleCheck, Copy, Loader2, Mail, Phone, Send, TriangleAlert } from "lucide-react"
import SectionHeading from "../ui/SectionHeading.jsx"
import Card from "../ui/Card.jsx"
import Button from "../ui/Button.jsx"
import { GithubIcon, LinkedinIcon, WhatsappIcon } from "../ui/BrandIcons.jsx"
import { profile } from "../../data/profile.js"

// Web3Forms: create a free access key at https://web3forms.com, then put it in
// a `.env` file as VITE_WEB3FORMS_KEY=your-key (see .env.example).
const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY || "YOUR_WEB3FORMS_ACCESS_KEY"

const fieldClass =
  "w-full rounded-lg border border-border bg-background/65 px-3.5 py-2.5 text-sm leading-relaxed text-foreground placeholder:text-subtle-foreground/80 shadow-xs transition-all duration-200 hover:border-border-strong focus:border-accent focus:bg-card focus:outline-none focus:ring-2 focus:ring-accent/15"

const directLinks = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    Icon: Mail,
    copyValue: profile.email,
  },
  {
    label: "Phone",
    value: profile.phone,
    href: `tel:${profile.phone}`,
    Icon: Phone,
    copyValue: profile.phone,
  },
  {
    label: "WhatsApp",
    value: "Message me directly",
    href: `https://wa.me/${profile.whatsapp}`,
    Icon: WhatsappIcon,
  },
  {
    label: "LinkedIn",
    value: "in/ahmed-fouad-9490a6291",
    href: profile.linkedin,
    Icon: LinkedinIcon,
  },
  {
    label: "GitHub",
    value: "github.com/ahmad-fouad1",
    href: profile.github,
    Icon: GithubIcon,
  },
]

export default function Contact() {
  const [status, setStatus] = useState("idle") // idle | sending | success | error
  const [message, setMessage] = useState("")
  const [copiedLabel, setCopiedLabel] = useState(null)

  const copyText = async (label, text) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedLabel(label)
      setTimeout(() => setCopiedLabel(null), 2000)
    } catch (error) {
      console.log("[v0] clipboard unavailable:", error?.message)
    }
  }

  const onSubmit = async (event) => {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)

    if (ACCESS_KEY === "YOUR_WEB3FORMS_ACCESS_KEY") {
      setStatus("error")
      setMessage("The form is not connected yet — add your Web3Forms access key to enable sending.")
      return
    }

    setStatus("sending")
    setMessage("")

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: formData,
      })
      const result = await response.json()

      if (result.success) {
        setStatus("success")
        setMessage("Thanks — your message is on its way. I usually reply within a day.")
        form.reset()
      } else {
        setStatus("error")
        setMessage(result.message || "Something went wrong. Please email me directly instead.")
      }
    } catch (error) {
      console.log("[v0] contact form error:", error?.message)
      setStatus("error")
      setMessage("Network error. Please email me directly instead.")
    }
  }

  return (
    <section id="contact" className="border-t border-border/80">
      <div className="mx-auto max-w-content px-5 py-20 sm:px-8 sm:py-24">
        <SectionHeading
          label="05 — Contact"
          title="Let's talk about AI engineering roles or projects."
          description="Send a message below, or reach me on whichever channel you prefer. Both land with me directly."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-14">
          <Card className="p-6 sm:p-8">
            <form onSubmit={onSubmit} className="flex flex-col gap-5">
              <input type="hidden" name="access_key" value={ACCESS_KEY} />
              <input type="hidden" name="subject" value={`New portfolio message for ${profile.name}`} />
              <input type="hidden" name="from_name" value="Portfolio contact form" />
              {/* Web3Forms spam honeypot */}
              <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} aria-hidden="true" />

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="label-mono">
                    Your name
                  </label>
                  <input id="name" name="name" type="text" required placeholder="Jane Doe" className={fieldClass} />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="label-mono">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="jane@company.com"
                    className={fieldClass}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="topic" className="label-mono">
                  Topic
                </label>
                <select id="topic" name="topic" className={fieldClass} defaultValue="AI / ML Engineering role">
                  <option>AI / ML Engineering role</option>
                  <option>Forward-Deployed / Full-Stack project</option>
                  <option>Collaboration or research</option>
                  <option>Something else</option>
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="label-mono">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  placeholder="Tell me a little about the role, team or problem you are working on."
                  className={fieldClass}
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <Button type="submit" disabled={status === "sending"}>
                  {status === "sending" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Send message
                    </>
                  )}
                </Button>
                <span className="font-mono text-[11px] text-subtle-foreground">
                  No backend, no database — handled by Web3Forms.
                </span>
              </div>

              <p aria-live="polite" className="min-h-5">
                {status === "success" ? (
                  <span className="inline-flex items-start gap-2 rounded-lg border border-success/25 bg-success/10 px-3.5 py-2.5 text-[13px] leading-relaxed text-success">
                    <CircleCheck className="mt-0.5 h-4 w-4 shrink-0" />
                    {message}
                  </span>
                ) : null}
                {status === "error" ? (
                  <span className="inline-flex items-start gap-2 rounded-lg border border-accent-border bg-accent-soft/75 px-3.5 py-2.5 text-[13px] leading-relaxed text-foreground">
                    <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    {message}
                  </span>
                ) : null}
              </p>
            </form>
          </Card>

          <div className="flex flex-col gap-6">
            <Card className="overflow-hidden">
              <ul className="divide-y divide-border">
                {directLinks.map(({ label, value, href, Icon, copyValue }) => (
                  <li
                    key={label}
                    className="flex items-center justify-between gap-3 p-4 transition-colors hover:bg-muted/35 sm:px-5"
                  >
                    <a
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel={href.startsWith("http") ? "noreferrer" : undefined}
                      className="group flex min-w-0 flex-1 items-center gap-3.5"
                    >
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border/90 bg-muted/65 text-muted-foreground transition-colors duration-200 group-hover:border-accent-border group-hover:bg-accent-soft group-hover:text-accent">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="flex min-w-0 flex-col">
                        <span className="label-mono">{label}</span>
                        <span className="truncate text-[13.5px] font-medium text-foreground transition-colors duration-200 group-hover:text-accent">
                          {value}
                        </span>
                      </span>
                    </a>
                    {copyValue ? (
                      <button
                        type="button"
                        onClick={() => copyText(label, copyValue)}
                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border bg-background text-muted-foreground shadow-xs transition-colors duration-200 hover:border-accent-border hover:bg-accent-soft hover:text-accent"
                      >
                        {copiedLabel === label ? <Check className="h-3.5 w-3.5 text-success" /> : <Copy className="h-3.5 w-3.5" />}
                        <span className="sr-only">Copy {label.toLowerCase()}</span>
                      </button>
                    ) : (
                      <a
                        href={href}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Open ${label}`}
                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-subtle-foreground transition-colors hover:text-accent"
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </Card>

            <Card className="border-accent-border/90 bg-accent-soft/50 p-5 sm:p-6">
              <p className="text-[13.5px] leading-relaxed text-foreground/90">
                Based in <span className="font-medium text-foreground">{profile.location}</span> and comfortable
                working on-site or remotely across time zones. Open to AI / ML Engineering and Forward Deployed
                Engineering roles.
              </p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}

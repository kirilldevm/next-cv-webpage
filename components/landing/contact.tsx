import type { ComponentProps, ComponentType } from "react"
import { MailIcon, MapPinIcon, SparklesIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { profile } from "@/lib/cv"

export function Contact() {
  return (
    <section id="contact" className="px-4 py-16 sm:px-6 sm:pb-24">
      <div className="mx-auto grid max-w-6xl items-stretch gap-8 rounded-[2rem] bg-muted/70 p-8 sm:p-12 lg:grid-cols-[1.15fr_0.85fr] lg:p-16">
        <div className="flex flex-col justify-center gap-6">
          <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
            Let’s talk about your product
          </h2>
          <p className="max-w-lg text-muted-foreground">
            Need a full-stack engineer for TypeScript SaaS — AI workflows, NestJS APIs, or a Next.js
            client that has to survive production? I am available for full-time or contract work
            from Rivne, remote.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button
              size="lg"
              className="rounded-full px-5"
              nativeButton={false}
              render={<a href={`mailto:${profile.email}`} />}
            >
              <MailIcon data-icon="inline-start" />
              Email me
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="rounded-full px-5"
              nativeButton={false}
              render={<a href={profile.github} target="_blank" rel="noreferrer" />}
            >
              <GitHubMark data-icon="inline-start" />
              GitHub
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="rounded-full px-5"
              nativeButton={false}
              render={<a href={profile.linkedin} target="_blank" rel="noreferrer" />}
            >
              <LinkedInMark data-icon="inline-start" />
              LinkedIn
            </Button>
            <Button
              size="lg"
              variant="secondary"
              className="rounded-full px-5"
              nativeButton={false}
              render={<a href={profile.cvPdf} download />}
            >
              Download CV
            </Button>
          </div>
        </div>
        <div className="flex flex-col justify-center gap-6 rounded-3xl bg-background p-8 shadow-sm ring-1 ring-foreground/8">
          <ContactRow icon={SparklesIcon} label="Availability" value={profile.availability} />
          <ContactRow icon={MapPinIcon} label="Location" value={profile.location} />
          <ContactRow
            icon={MailIcon}
            label="Email"
            value={profile.email}
            href={`mailto:${profile.email}`}
          />
          <ContactRow
            icon={GitHubMark}
            label="GitHub"
            value={profile.githubLabel}
            href={profile.github}
          />
          <ContactRow
            icon={LinkedInMark}
            label="LinkedIn"
            value="kirill-makliuk"
            href={profile.linkedin}
          />
        </div>
      </div>
    </section>
  )
}

function ContactRow({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: ComponentType<ComponentProps<"svg">>
  label: string
  value: string
  href?: string
}) {
  const content = href ? (
    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="hover:underline">
      {value}
    </a>
  ) : (
    value
  )

  return (
    <div className="flex items-start gap-3">
      <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-xl bg-hero/10 text-hero">
        <Icon className="size-4" />
      </span>
      <div className="min-w-0">
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="font-medium break-all">{content}</p>
      </div>
    </div>
  )
}

function GitHubMark(props: ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.52 2.87 8.36 6.84 9.72.5.1.68-.22.68-.49 0-.24-.01-.87-.01-1.71-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.36 1.12 2.94.86.09-.67.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.7 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.9-1.32 2.74-1.05 2.74-1.05.55 1.4.2 2.44.1 2.7.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.8-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.6.69.49A10.03 10.03 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z" />
    </svg>
  )
}

function LinkedInMark(props: ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.22.79 24 1.77 24h20.46c.98 0 1.77-.78 1.77-1.73V1.73C24 .77 23.21 0 22.23 0Z" />
    </svg>
  )
}

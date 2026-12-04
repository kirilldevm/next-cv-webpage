import type { ComponentProps } from "react"
import Image from "next/image"
import { MailIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { profile, summary } from "@/lib/cv"

export function Contact() {
  return (
    <section id="contact" className="px-4 py-16 sm:px-6 sm:pb-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2">
        <div className="flex flex-col items-start gap-5">
          <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
            Designed with care about your career
          </h2>
          <p className="max-w-xl text-muted-foreground">{summary}</p>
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
              variant="secondary"
              className="rounded-full px-5"
              nativeButton={false}
              render={<a href={profile.cvPdf} download />}
            >
              Download CV
            </Button>
          </div>
          <p className="text-sm text-muted-foreground">{profile.email}</p>
        </div>
        <div className="relative mx-auto w-full max-w-sm">
          <div className="overflow-hidden rounded-[2rem] bg-muted shadow-xl ring-1 ring-foreground/10">
            <Image
              src={profile.photo}
              alt={profile.name}
              width={640}
              height={800}
              className="aspect-[4/5] w-full object-cover object-top"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

function GitHubMark(props: ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.52 2.87 8.36 6.84 9.72.5.1.68-.22.68-.49 0-.24-.01-.87-.01-1.71-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.36 1.12 2.94.86.09-.67.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.7 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.9-1.32 2.74-1.05 2.74-1.05.55 1.4.2 2.44.1 2.7.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.8-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.6.69.49A10.03 10.03 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z" />
    </svg>
  )
}

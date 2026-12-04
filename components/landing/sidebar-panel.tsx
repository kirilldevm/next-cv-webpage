"use client"

import { useEffect, useState, type ComponentProps } from "react"
import Image from "next/image"
import { FileTextIcon, MailIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { nav, profile } from "@/lib/cv"
import { cn } from "@/lib/utils"

export function SidebarPanel({
  onNavigate,
  className,
}: {
  onNavigate?: () => void
  className?: string
}) {
  const [active, setActive] = useState("#about")

  useEffect(() => {
    const ids = nav.map((item) => item.href.slice(1))
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el))

    if (elements.length === 0) {
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible?.target.id) {
          setActive(`#${visible.target.id}`)
        }
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0.1, 0.25, 0.5] }
    )

    for (const el of elements) {
      observer.observe(el)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <div className={cn("flex h-full flex-col gap-6 p-5", className)}>
      <a href="#top" onClick={onNavigate} className="flex flex-col items-center gap-3 text-center">
        <span className="relative size-12 overflow-hidden rounded-xl ring-1 ring-foreground/10">
          <Image
            src={profile.logo}
            alt={`${profile.name} logo`}
            fill
            sizes="48px"
            unoptimized
            className="object-cover"
          />
        </span>
        <span className="relative size-36 overflow-hidden rounded-2xl ring-1 ring-foreground/10">
          <Image
            src={profile.photo}
            alt={`${profile.name}, ${profile.title}`}
            fill
            sizes="144px"
            unoptimized
            className="object-cover object-top"
          />
        </span>
        <span>
          <span className="font-heading block text-lg font-semibold">{profile.name}</span>
          <span className="text-hero block text-sm font-medium">{profile.title}</span>
        </span>
      </a>
      <p className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
        <span className="size-2 rounded-full bg-emerald-500" />
        {profile.availability}
      </p>
      <nav className="flex flex-col gap-1">
        {nav.map((item) => {
          const isActive = active === item.href
          return (
            <a
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={cn(
                "rounded-xl px-3 py-2 text-sm transition-colors",
                isActive
                  ? "bg-hero font-medium text-hero-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              {item.label}
            </a>
          )
        })}
      </nav>
      <div className="mt-auto flex flex-col gap-3">
        <Button
          className="w-full rounded-full"
          nativeButton={false}
          render={<a href={profile.cvPdf} download />}
        >
          <FileTextIcon data-icon="inline-start" />
          Download CV
        </Button>
        <div className="flex items-center justify-center gap-2">
        <Button
          variant="ghost"
          size="icon"
          className="rounded-full"
          nativeButton={false}
          render={<a href={`mailto:${profile.email}`} aria-label="Email" />}
        >
          <MailIcon />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="rounded-full"
          nativeButton={false}
          render={<a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" />}
        >
          <GitHubMark className="size-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="rounded-full"
          nativeButton={false}
          render={
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" />
          }
        >
          <LinkedInMark className="size-4" />
        </Button>
        </div>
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

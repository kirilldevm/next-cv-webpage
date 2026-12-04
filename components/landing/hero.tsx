import Image from "next/image"
import { FileTextIcon, SparklesIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { profile } from "@/lib/cv"
import { Wave } from "@/components/landing/wave"
import { SiteHeader } from "@/components/landing/site-header"

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-hero text-hero-foreground">
      <SiteHeader />
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 pt-24 pb-8 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:pt-28 lg:pb-4">
        <div className="flex flex-col items-start gap-5">
          <Badge
            variant="outline"
            className="border-hero-foreground/20 bg-hero-foreground/10 text-hero-foreground"
          >
            {profile.availability} · {profile.location}
          </Badge>
          <div className="flex flex-col gap-2">
            <p className="text-sm font-medium text-hero-foreground/80">{profile.title}</p>
            <h1 className="font-heading text-4xl leading-tight font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              {profile.name}
            </h1>
          </div>
          <p className="max-w-lg text-lg text-hero-foreground/90">{profile.headline}</p>
          <p className="max-w-lg text-base text-hero-foreground/80">{profile.subheadline}</p>
          <div className="flex flex-wrap gap-3">
            <Button
              size="lg"
              className="rounded-full px-6"
              nativeButton={false}
              render={<a href="#contact" />}
            >
              Get in touch
            </Button>
            <Button
              size="lg"
              variant="secondary"
              className="rounded-full px-6"
              nativeButton={false}
              render={<a href="#intro" />}
            >
              Watch intro
            </Button>
          </div>
        </div>
        <div className="relative mx-auto min-h-80 w-full max-w-lg">
          <div className="absolute top-6 left-0 z-10 hidden w-52 rounded-2xl bg-card p-3 shadow-xl ring-1 ring-foreground/10 sm:block">
            <div className="flex items-center gap-2 text-card-foreground">
              <FileTextIcon className="size-4 shrink-0 text-primary" />
              <span className="text-xs font-medium">{profile.name}</span>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">{profile.title}</p>
          </div>
          <div className="relative mx-auto mt-4 w-[min(100%,20rem)] overflow-hidden rounded-[2rem] bg-card shadow-2xl ring-4 ring-hero-foreground/20">
            <Image
              src={profile.photo}
              alt={`${profile.name}, ${profile.title}`}
              width={768}
              height={1024}
              priority
              unoptimized
              className="aspect-[4/5] w-full object-cover object-top"
            />
          </div>
          <div className="absolute right-0 bottom-8 hidden max-w-48 rounded-2xl bg-card p-3 text-card-foreground shadow-xl ring-1 ring-foreground/10 sm:flex sm:flex-col sm:gap-2">
            <SparklesIcon className="size-4 text-primary" />
            <p className="text-xs font-medium">AI-native full-stack</p>
            <p className="text-xs text-muted-foreground">React · NestJS · AWS</p>
          </div>
        </div>
      </div>
      <Wave className="relative -mb-px block h-16 w-full text-background sm:h-24" />
    </section>
  )
}

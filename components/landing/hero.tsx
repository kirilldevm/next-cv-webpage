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
        <div className="flex flex-col items-start gap-6">
          <Badge
            variant="outline"
            className="border-hero-foreground/20 bg-hero-foreground/10 text-hero-foreground"
          >
            {profile.availability} · {profile.location}
          </Badge>
          <h1 className="font-heading max-w-xl text-4xl leading-tight font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            {profile.headline}
          </h1>
          <p className="max-w-lg text-base text-hero-foreground/80 sm:text-lg">
            {profile.subheadline}
          </p>
          <Button
            size="lg"
            className="rounded-full px-6"
            nativeButton={false}
            render={<a href="#contact" />}
          >
            Get in touch
          </Button>
        </div>
        <div className="relative mx-auto min-h-80 w-full max-w-lg">
          <div className="absolute top-6 left-2 hidden w-40 rounded-2xl bg-card p-3 shadow-xl ring-1 ring-foreground/10 sm:block">
            <div className="flex items-center gap-2 text-card-foreground">
              <FileTextIcon className="size-4 text-primary" />
              <span className="text-xs font-medium">Kirill M. — CV</span>
            </div>
            <div className="mt-3 flex flex-col gap-1.5">
              <div className="h-1.5 w-full rounded-full bg-muted" />
              <div className="h-1.5 w-4/5 rounded-full bg-muted" />
              <div className="h-1.5 w-3/5 rounded-full bg-muted" />
            </div>
          </div>
          <div className="relative mx-auto mt-4 w-[min(100%,20rem)] overflow-hidden rounded-[2rem] bg-card shadow-2xl ring-4 ring-hero-foreground/20">
            <Image
              src={profile.photo}
              alt={`${profile.name}, ${profile.title}`}
              width={640}
              height={800}
              priority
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

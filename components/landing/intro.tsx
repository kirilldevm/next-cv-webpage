import Image from "next/image"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { about, profile } from "@/lib/cv"

export function Intro() {
  return (
    <section id="about" className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-12">
        <div className="grid items-start gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="flex flex-col gap-5">
            <Badge variant="secondary" className="w-fit">
              About
            </Badge>
            <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
              {about.title}
            </h2>
            <p className="text-lg font-medium">{about.lead}</p>
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 32)} className="text-muted-foreground">
                {paragraph}
              </p>
            ))}
          </div>
          <div className="flex flex-col gap-6">
            <div className="overflow-hidden rounded-[2rem] bg-muted shadow-xl ring-1 ring-foreground/10">
              <Image
                src={profile.photo}
                alt={profile.name}
                width={640}
                height={800}
                className="aspect-[4/5] w-full object-cover object-top"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              {about.facts.map((fact) => (
                <Card key={fact.label} size="sm" className="rounded-2xl">
                  <CardHeader>
                    <CardTitle className="text-muted-foreground text-xs font-normal">
                      {fact.label}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="font-medium">{fact.value}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
        <div className="grid items-stretch gap-6 lg:grid-cols-[0.7fr_1.3fr]">
          <Card className="rounded-3xl shadow-sm">
            <CardHeader>
              <CardTitle>Video introduction</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              <p className="text-sm text-muted-foreground">
                A few minutes on who I am, how I work, and the kind of SaaS I ship — the same story
                as this page, in my own voice.
              </p>
              <p className="text-sm text-muted-foreground">
                {profile.name} · {profile.title} · {profile.location}
              </p>
            </CardContent>
          </Card>
          <div className="overflow-hidden rounded-3xl bg-hero shadow-lg ring-1 ring-foreground/10">
            <div className="aspect-video">
              <iframe
                className="size-full"
                src={`https://www.youtube.com/embed/${profile.youtubeId}`}
                title={`${profile.name} video introduction`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

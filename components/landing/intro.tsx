import { StarIcon } from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { profile } from "@/lib/cv"

export function Intro() {
  return (
    <section id="about" className="px-4 py-8 sm:px-6 sm:py-16">
      <div className="mx-auto grid max-w-6xl items-start gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <Card className="rounded-3xl shadow-sm">
          <CardHeader>
            <CardTitle>Video introduction</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <Avatar size="lg">
                <AvatarImage src={profile.photo} alt={profile.name} />
                <AvatarFallback>KM</AvatarFallback>
              </Avatar>
              <div className="flex flex-col">
                <p className="font-medium">{profile.name}</p>
                <p className="text-sm text-muted-foreground">{profile.title}</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              A short intro — who I am, how I work, and the kind of SaaS I ship.
            </p>
            <div className="flex gap-1 text-primary">
              {Array.from({ length: 5 }).map((_, i) => (
                <StarIcon key={i} className="size-4 fill-current" />
              ))}
            </div>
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
    </section>
  )
}

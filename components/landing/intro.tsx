import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { about, profile } from "@/lib/cv"

function HighlightedText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g)
  return (
    <>
      {parts.map((part, index) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return (
            <strong key={`${part}-${index}`} className="font-semibold text-hero">
              {part.slice(2, -2)}
            </strong>
          )
        }
        return <span key={`${part}-${index}`}>{part}</span>
      })}
    </>
  )
}

export function Intro() {
  return (
    <section id="about" className="scroll-mt-20 px-4 py-10 sm:px-6 sm:py-14">
      <div id="top" className="mx-auto flex max-w-6xl flex-col gap-10">
        <div className="flex w-full flex-col gap-5">
          <p className="text-xs font-medium tracking-wide text-hero">{about.kicker}</p>
          <h1 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
            {about.title}
            <span className="mt-1 block text-xl font-semibold text-hero sm:text-2xl">
              {about.subtitle}
            </span>
          </h1>
          <div className="flex w-full flex-col gap-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 40)}>
                <HighlightedText text={paragraph} />
              </p>
            ))}
          </div>
          <div className="grid grid-cols-2 overflow-hidden rounded-3xl border sm:grid-cols-4">
            {about.facts.map((fact, index) => (
              <div
                key={fact.label}
                className={`flex flex-col justify-center gap-1 px-6 py-6 ${
                  index % 2 === 0 ? "border-r" : ""
                } ${index < 2 ? "border-b sm:border-b-0" : ""} ${
                  index < 3 ? "sm:border-r" : "sm:border-r-0"
                }`}
              >
                <p className="font-heading text-2xl font-semibold tracking-tight">{fact.value}</p>
                <p className="text-sm text-muted-foreground">{fact.label}</p>
              </div>
            ))}
          </div>
        </div>
        <div
          id="intro"
          className="grid scroll-mt-8 items-stretch gap-6 lg:grid-cols-[0.7fr_1.3fr]"
        >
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
                {profile.name} · {profile.title}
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

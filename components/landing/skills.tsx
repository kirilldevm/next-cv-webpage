import { Badge } from "@/components/ui/badge"
import { skillGroups } from "@/lib/cv"

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-20 px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-8">
        <div className="flex flex-col gap-2">
          <p className="text-sm font-medium tracking-wide text-hero">// skills</p>
          <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">Skills</h2>
          <p className="max-w-xl text-muted-foreground">
            What I use in production — frontend, backend, AI, and cloud.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          {skillGroups.map((group) => (
            <div key={group.title} className="flex flex-col gap-3">
              <p className="text-sm font-medium">{group.title}</p>
              <div className="flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <Badge key={item} variant="secondary">
                    {item}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

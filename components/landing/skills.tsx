import { Badge } from "@/components/ui/badge"
import { skillGroups } from "@/lib/cv"

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-20 px-4 py-10 sm:px-6 sm:py-14">
      <div className="mx-auto flex max-w-6xl flex-col gap-8">
        <div className="flex flex-col gap-1">
          <p className="text-sm font-medium tracking-wide text-hero">// skills</p>
          <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
            Technical Skills
          </h2>
        </div>
        <div className="grid gap-x-16 gap-y-10 sm:grid-cols-2">
          {skillGroups.map((group) => (
            <div key={group.title} className="flex flex-col gap-3">
              <p className="text-xs font-medium tracking-[0.16em] text-hero uppercase">
                {group.title}
              </p>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <Badge
                    key={item}
                    variant="outline"
                    className="h-8 rounded-full border-hero/35 px-3.5 text-sm text-foreground"
                  >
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

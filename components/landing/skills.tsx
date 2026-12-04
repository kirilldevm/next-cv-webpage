import { Badge } from "@/components/ui/badge"
import { skillGroups } from "@/lib/cv"

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-20 px-4 py-10 sm:px-6 sm:py-14">
      <div className="mx-auto flex max-w-6xl flex-col gap-6">
        <div className="flex flex-col gap-1">
          <p className="text-sm font-medium tracking-wide text-hero">// skills</p>
          <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">Skills</h2>
        </div>
        <div className="flex flex-col gap-6 sm:gap-8">
          {skillGroups.map((group) => (
            <div key={group.title} className="flex flex-wrap items-center gap-x-2 gap-y-3">
              <p className="w-full text-sm font-medium sm:w-24 sm:shrink-0">{group.title}</p>
              {group.items.map((item) => (
                <Badge
                  key={item}
                  variant="secondary"
                  className="h-7 px-3 text-sm"
                >
                  {item}
                </Badge>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

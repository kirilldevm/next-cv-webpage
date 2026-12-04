import { education } from "@/lib/cv"

export function Education() {
  return (
    <section id="education" className="scroll-mt-20 px-4 py-10 sm:px-6 sm:py-14">
      <div className="mx-auto flex max-w-6xl flex-col gap-6">
        <div className="flex flex-col gap-2">
          <p className="text-sm font-medium tracking-wide text-hero">// education</p>
          <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
            Education
          </h2>
        </div>
        <ol className="relative ml-1.5 max-w-3xl">
          <span
            className="absolute top-2 bottom-2 left-[5px] w-px bg-hero/35"
            aria-hidden
          />
          {education.map((item, index) => (
            <li key={item.id} className="relative pb-10 pl-8 last:pb-0">
              <span
                className={`absolute top-1.5 left-0 size-3 rounded-full ring-4 ring-background ${
                  index === 0 ? "bg-hero" : "bg-muted-foreground/50"
                }`}
                aria-hidden
              />
              <div className="flex flex-col gap-2">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                  <div>
                    <p className="font-heading text-lg font-semibold">{item.degree}</p>
                    {item.school !== item.degree ? (
                      <p className="text-sm font-medium text-hero">{item.school}</p>
                    ) : null}
                  </div>
                  <p className="shrink-0 text-sm text-muted-foreground sm:pt-1">{item.period}</p>
                </div>
                {item.field ? (
                  <p className="text-sm text-muted-foreground">{item.field}</p>
                ) : null}
                {"detail" in item && item.detail ? (
                  <p className="text-sm text-muted-foreground">{item.detail}</p>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

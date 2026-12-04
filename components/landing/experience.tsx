"use client"

import { Badge } from "@/components/ui/badge"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { education, employment, experience, languages, skillGroups } from "@/lib/cv"

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-20 px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-12">
        <div className="flex flex-col gap-8">
          <p className="text-sm font-medium tracking-wide text-hero">// experience</p>
          <h2 className="font-heading text-3xl font-semibold tracking-tight">Employment history</h2>
          <ol className="relative ml-1.5">
            <span
              className="absolute top-2 bottom-2 left-[5px] w-px bg-hero/35"
              aria-hidden
            />
            {employment.map((job, index) => (
              <li key={job.id} className="relative pb-10 pl-8 last:pb-0">
                <span
                  className={`absolute top-1.5 left-0 size-3 rounded-full ring-4 ring-background ${
                    index === 0 ? "bg-hero" : "bg-muted-foreground/50"
                  }`}
                  aria-hidden
                />
                <div className="flex flex-col gap-3">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                    <div>
                      <p className="font-heading text-lg font-semibold">{job.role}</p>
                      <p className="text-sm font-medium text-hero">
                        {job.company} · {job.workMode}
                      </p>
                    </div>
                    <p className="shrink-0 text-sm text-muted-foreground sm:pt-1">
                      {job.period} · {job.duration}
                    </p>
                  </div>
                  <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
                    {job.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-2">
                        <span className="text-hero">▸</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                  {job.stack ? (
                    <div className="flex flex-wrap gap-1.5">
                      {job.stack.map((tech) => (
                        <Badge key={tech} variant="secondary">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  ) : null}
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="flex flex-col gap-6">
            <h3 className="font-heading text-2xl font-semibold tracking-tight">Selected work</h3>
            <Accordion defaultValue={[experience[0].id]}>
              {experience.map((job) => (
                <AccordionItem key={job.id} value={job.id}>
                  <AccordionTrigger>
                    <span className="flex flex-col items-start gap-1 pr-4">
                      <span>{job.title}</span>
                      <span className="text-xs font-normal text-muted-foreground">{job.period}</span>
                    </span>
                  </AccordionTrigger>
                  <AccordionContent>
                    <ul className="flex flex-col gap-2 text-muted-foreground">
                      {job.bullets.map((bullet) => (
                        <li key={bullet}>▸ {bullet}</li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
          <div className="flex flex-col gap-8">
            <div id="skills" className="flex scroll-mt-20 flex-col gap-4">
              <p className="text-sm font-medium tracking-wide text-hero">// skills</p>
              <h2 className="font-heading text-3xl font-semibold tracking-tight">Skills</h2>
              {skillGroups.map((group) => (
                <div key={group.title} className="flex flex-col gap-2">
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
            <div id="education" className="flex scroll-mt-20 flex-col gap-3">
              <h3 className="font-heading text-xl font-semibold">Education</h3>
              {education.map((item) => (
                <div key={item.school} className="flex flex-col gap-1">
                  <p className="font-medium">{item.degree}</p>
                  <p className="text-sm text-muted-foreground">{item.school}</p>
                  <p className="text-sm text-muted-foreground">{item.detail}</p>
                </div>
              ))}
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="font-heading text-xl font-semibold">Languages</h3>
              {languages.map((lang) => (
                <p key={lang.name} className="text-sm text-muted-foreground">
                  {lang.name} — {lang.level}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

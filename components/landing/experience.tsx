"use client"

import { Badge } from "@/components/ui/badge"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { education, experience, languages, skillGroups } from "@/lib/cv"

export function Experience() {
  return (
    <section id="experience" className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="flex flex-col gap-6">
          <h2 className="font-heading text-3xl font-semibold tracking-tight">Experience</h2>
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
          <div className="flex flex-col gap-4">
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
          <div className="flex flex-col gap-3">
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
    </section>
  )
}

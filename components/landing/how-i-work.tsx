import { ClipboardListIcon, CodeXmlIcon, RocketIcon } from "lucide-react"

import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { process } from "@/lib/cv"

const icons = [ClipboardListIcon, CodeXmlIcon, RocketIcon]

export function HowIWork() {
  return (
    <section id="how" className="scroll-mt-20 px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-10">
        <h2 className="font-heading text-center text-3xl font-semibold tracking-tight sm:text-4xl">
          How I work
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          {process.map((item, index) => {
            const Icon = icons[index]
            return (
              <Card key={item.step} className="rounded-3xl shadow-sm">
                <CardHeader>
                  <div className="mb-3 flex size-10 items-center justify-center rounded-xl bg-hero/10 text-hero">
                    <Icon />
                  </div>
                  <CardTitle className="text-lg">
                    {item.step}. {item.title}
                  </CardTitle>
                  <CardDescription>{item.description}</CardDescription>
                </CardHeader>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}

import {
  CreditCardIcon,
  DatabaseIcon,
  GaugeIcon,
  GlobeIcon,
  RadioIcon,
  TypeIcon,
} from "lucide-react"

import { extraFeatures } from "@/lib/cv"

const icons = [TypeIcon, RadioIcon, CreditCardIcon, DatabaseIcon, GlobeIcon, GaugeIcon]

export function MoreFeatures() {
  return (
    <section className="px-4 py-16 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-10">
        <h2 className="font-heading text-center text-3xl font-semibold tracking-tight">
          More features
        </h2>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {extraFeatures.map((item, index) => {
            const Icon = icons[index]
            return (
              <div key={item.title} className="flex flex-col items-center gap-3 text-center">
                <div className="flex size-12 items-center justify-center rounded-2xl bg-hero/10 text-hero">
                  <Icon />
                </div>
                <h3 className="font-medium">{item.title}</h3>
                <p className="max-w-xs text-sm text-muted-foreground">{item.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

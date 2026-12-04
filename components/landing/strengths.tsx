import Image from "next/image"
import { BotIcon, CloudIcon, LayersIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { profile, strengths } from "@/lib/cv"

const visuals = [BotIcon, LayersIcon, CloudIcon]

export function Strengths() {
  return (
    <section className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-16">
        <h2 className="font-heading text-center text-3xl font-semibold tracking-tight sm:text-4xl">
          Features
        </h2>
        {strengths.map((item, index) => {
          const Icon = visuals[index]
          const reverse = item.align === "right"
          return (
            <div
              key={item.title}
              className="grid items-center gap-8 lg:grid-cols-2"
            >
              <div className={reverse ? "lg:order-2" : undefined}>
                <div className="mx-auto flex size-56 items-center justify-center rounded-full bg-hero/10 sm:size-72">
                  <Icon className="size-24 text-hero" />
                </div>
              </div>
              <div className={`flex max-w-md flex-col gap-4 ${reverse ? "lg:order-1 lg:ml-auto" : ""}`}>
                <h3 className="font-heading text-2xl font-semibold">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
                <Button
                  className="w-fit rounded-full px-5"
                  nativeButton={false}
                  render={<a href={item.href} />}
                >
                  {item.cta}
                </Button>
              </div>
            </div>
          )
        })}
        <div className="grid items-center gap-8 rounded-[2rem] bg-muted/60 p-8 lg:grid-cols-2 lg:p-12">
          <div className="flex flex-col gap-4">
            <h3 className="font-heading text-3xl font-semibold tracking-tight">
              Designed with care about your product
            </h3>
            <p className="text-muted-foreground">
              From meeting bots and fleet maps to 3D quoting and college-admissions AI — I take
              features from a brief to production, including the unglamorous parts: auth, files,
              jobs, and recovery.
            </p>
          </div>
          <div className="relative mx-auto w-full max-w-xs">
            <div className="overflow-hidden rounded-3xl bg-card shadow-lg ring-1 ring-foreground/10">
              <Image
                src={profile.photo}
                alt=""
                width={480}
                height={480}
                className="aspect-square w-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

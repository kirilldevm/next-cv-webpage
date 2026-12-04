import { Contact } from "@/components/landing/contact"
import { Experience } from "@/components/landing/experience"
import { Hero } from "@/components/landing/hero"
import { HowIWork } from "@/components/landing/how-i-work"
import { Intro } from "@/components/landing/intro"
import { MoreFeatures } from "@/components/landing/more-features"
import { Projects } from "@/components/landing/projects"
import { Reveal } from "@/components/landing/reveal"
import { SiteFooter } from "@/components/landing/site-footer"
import { SiteShell } from "@/components/landing/site-shell"
import { Strengths } from "@/components/landing/strengths"

export default function Page() {
  return (
    <SiteShell>
      <main>
        <Hero />
        <Reveal>
          <Intro />
        </Reveal>
        <Reveal>
          <HowIWork />
        </Reveal>
        <Reveal>
          <Strengths />
        </Reveal>
        <Reveal>
          <MoreFeatures />
        </Reveal>
        <Reveal>
          <Projects />
        </Reveal>
        <Reveal>
          <Experience />
        </Reveal>
        <Reveal>
          <Contact />
        </Reveal>
        <SiteFooter />
      </main>
    </SiteShell>
  )
}

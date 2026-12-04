import { Contact } from "@/components/landing/contact"
import { Experience } from "@/components/landing/experience"
import { Hero } from "@/components/landing/hero"
import { Intro } from "@/components/landing/intro"
import { Projects } from "@/components/landing/projects"
import { Reveal } from "@/components/landing/reveal"
import { SiteFooter } from "@/components/landing/site-footer"
import { SiteShell } from "@/components/landing/site-shell"

export default function Page() {
  return (
    <SiteShell>
      <main>
        <Hero />
        <Reveal>
          <Intro />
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

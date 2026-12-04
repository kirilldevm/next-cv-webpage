import { Contact } from "@/components/landing/contact"
import { Education } from "@/components/landing/education"
import { Experience } from "@/components/landing/experience"
import { Hero } from "@/components/landing/hero"
import { Intro } from "@/components/landing/intro"
import { Projects } from "@/components/landing/projects"
import { Reveal } from "@/components/landing/reveal"
import { SiteFooter } from "@/components/landing/site-footer"
import { SiteShell } from "@/components/landing/site-shell"
import { Skills } from "@/components/landing/skills"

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
          <Skills />
        </Reveal>
        <Reveal>
          <Education />
        </Reveal>
        <Reveal>
          <Contact />
        </Reveal>
        <SiteFooter />
      </main>
    </SiteShell>
  )
}

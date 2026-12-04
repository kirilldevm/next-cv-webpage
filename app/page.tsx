import { Contact } from "@/components/landing/contact"
import { Experience } from "@/components/landing/experience"
import { Hero } from "@/components/landing/hero"
import { HowIWork } from "@/components/landing/how-i-work"
import { Intro } from "@/components/landing/intro"
import { MoreFeatures } from "@/components/landing/more-features"
import { Projects } from "@/components/landing/projects"
import { SiteFooter } from "@/components/landing/site-footer"
import { Strengths } from "@/components/landing/strengths"

export default function Page() {
  return (
    <main>
      <Hero />
      <HowIWork />
      <Intro />
      <Strengths />
      <MoreFeatures />
      <Projects />
      <Experience />
      <Contact />
      <SiteFooter />
    </main>
  )
}

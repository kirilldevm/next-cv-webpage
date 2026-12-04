import { Separator } from "@/components/ui/separator"
import { nav, profile } from "@/lib/cv"

export function SiteFooter() {
  return (
    <footer className="bg-hero text-hero-foreground">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-12 sm:px-6 sm:py-16">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <span className="flex size-8 items-center justify-center rounded-lg bg-hero-foreground/15 text-sm font-semibold">
                KM
              </span>
              <span className="font-heading font-semibold">{profile.shortName}</span>
            </div>
            <p className="text-sm text-hero-foreground/70">{profile.title}</p>
          </div>
          <div className="flex flex-col gap-2 text-sm">
            <p className="font-medium">On this page</p>
            {nav.map((item) => (
              <a key={item.href} href={item.href} className="text-hero-foreground/70 hover:text-hero-foreground">
                {item.label}
              </a>
            ))}
          </div>
          <div className="flex flex-col gap-2 text-sm">
            <p className="font-medium">Contact</p>
            <a href={`mailto:${profile.email}`} className="text-hero-foreground/70 hover:text-hero-foreground">
              Email
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="text-hero-foreground/70 hover:text-hero-foreground"
            >
              GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="text-hero-foreground/70 hover:text-hero-foreground"
            >
              LinkedIn
            </a>
            <a href={profile.cvPdf} download className="text-hero-foreground/70 hover:text-hero-foreground">
              PDF CV
            </a>
          </div>
          <div className="flex flex-col gap-2 text-sm">
            <p className="font-medium">Focus</p>
            <p className="text-hero-foreground/70">SaaS</p>
            <p className="text-hero-foreground/70">AI workflows</p>
            <p className="text-hero-foreground/70">AWS</p>
          </div>
        </div>
        <Separator className="bg-hero-foreground/15" />
        <p className="text-xs text-hero-foreground/60">
          © {new Date().getFullYear()} {profile.name}. Built with Next.js, Tailwind, and shadcn/ui.
        </p>
      </div>
    </footer>
  )
}

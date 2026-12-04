import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { projects } from "@/lib/cv"

export function Projects() {
  return (
    <section id="projects" className="mt-16 bg-hero px-4 py-16 text-hero-foreground sm:mt-24 sm:px-6 sm:py-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-10">
        <div className="flex flex-col items-center gap-2 text-center">
          <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
            We&apos;ve got you covered
          </h2>
          <p className="max-w-xl text-hero-foreground/80">
            Recent production work across AI meetings, fleet ops, 3D quoting, EdTech, and lead-gen.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <Card key={project.id} className="rounded-3xl">
              <CardHeader>
                <Badge variant="secondary">{project.tag}</Badge>
                <CardTitle className="text-lg">{project.name}</CardTitle>
                <CardDescription>{project.role}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{project.summary}</p>
              </CardContent>
              <CardFooter className="flex-wrap gap-1.5 border-0 bg-transparent">
                {project.stack.slice(0, 4).map((tech) => (
                  <Badge key={tech} variant="outline">
                    {tech}
                  </Badge>
                ))}
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

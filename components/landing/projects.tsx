import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { githubProjects, profile, projects } from "@/lib/cv"

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-20 px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-10">
        <div className="flex flex-col gap-2">
          <p className="text-sm font-medium tracking-wide text-hero">// projects</p>
          <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
            Work &amp; projects
          </h2>
          <p className="max-w-xl text-muted-foreground">
            Production SaaS — meetings AI, fleet ops, 3D quoting, EdTech, and lead-gen. Stack on each card is what I actually used.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <Card key={project.id} className="rounded-3xl transition-transform duration-300 hover:-translate-y-1">
              <CardHeader>
                <Badge variant="secondary">{project.tag}</Badge>
                <CardTitle className="text-lg">
                  {"url" in project && project.url ? (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:underline"
                    >
                      {project.name}
                    </a>
                  ) : (
                    project.name
                  )}
                </CardTitle>
                <CardDescription>{project.role}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{project.summary}</p>
              </CardContent>
              <CardFooter className="flex-wrap items-center justify-between gap-3 border-0 bg-transparent">
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <Badge key={tech} variant="outline">
                      {tech}
                    </Badge>
                  ))}
                </div>
                {"url" in project && project.url ? (
                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-full"
                    nativeButton={false}
                    render={<a href={project.url} target="_blank" rel="noreferrer" />}
                  >
                    Visit product
                  </Button>
                ) : null}
              </CardFooter>
            </Card>
          ))}
        </div>
        <div id="github" className="flex flex-col gap-6">
          <div className="flex flex-col items-center gap-2 text-center">
            <h3 className="font-heading text-2xl font-semibold tracking-tight">Open source on GitHub</h3>
            <p className="max-w-xl text-sm text-muted-foreground">
              Public experiments — Claude agents, AWS serverless, Kafka, GraphQL, and realtime apps.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {githubProjects.map((project) => (
              <Card key={project.id} className="rounded-3xl">
                <CardHeader>
                  <Badge variant="secondary">{project.tag}</Badge>
                  <CardTitle className="text-lg">{project.name}</CardTitle>
                  <CardDescription>kirilldevm</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{project.summary}</p>
                </CardContent>
                <CardFooter className="border-0 bg-transparent">
                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-full"
                    nativeButton={false}
                    render={<a href={project.url} target="_blank" rel="noreferrer" />}
                  >
                    View repo
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
          <div className="flex justify-center">
            <Button
              className="rounded-full"
              nativeButton={false}
              render={<a href={profile.github} target="_blank" rel="noreferrer" />}
            >
              All repositories
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

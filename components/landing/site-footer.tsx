import { profile } from "@/lib/cv"

export function SiteFooter() {
  return (
    <footer className="border-t px-4 py-8 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p>TypeScript · Next.js · NestJS · OpenAI</p>
      </div>
    </footer>
  )
}

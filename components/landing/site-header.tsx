"use client"

import { MenuIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { nav, profile } from "@/lib/cv"

export function SiteHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-40">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#top" className="flex items-center gap-2 text-hero-foreground">
          <span className="flex size-8 items-center justify-center rounded-lg bg-hero-foreground/15 text-sm font-semibold">
            KM
          </span>
          <span className="font-heading text-sm font-semibold tracking-tight">
            {profile.shortName}
          </span>
        </a>
        <nav className="hidden items-center gap-8 text-sm text-hero-foreground/80 md:flex">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="hover:text-hero-foreground">
              {item.label}
            </a>
          ))}
        </nav>
        <div className="hidden md:block">
          <Button
            size="lg"
            className="rounded-full px-5"
            nativeButton={false}
            render={<a href={profile.cvPdf} download />}
          >
            Download CV
          </Button>
        </div>
        <Sheet>
          <SheetTrigger
            render={<Button variant="ghost" size="icon" className="text-hero-foreground md:hidden" />}
          >
            <MenuIcon />
            <span className="sr-only">Open menu</span>
          </SheetTrigger>
          <SheetContent side="right">
            <SheetHeader>
              <SheetTitle>Menu</SheetTitle>
            </SheetHeader>
            <nav className="flex flex-col gap-3 px-4">
              {nav.map((item) => (
                <a key={item.href} href={item.href} className="py-2 text-sm">
                  {item.label}
                </a>
              ))}
              <Button
                className="mt-2 rounded-full"
                nativeButton={false}
                render={<a href={profile.cvPdf} download />}
              >
                Download CV
              </Button>
              <a href={profile.github} target="_blank" rel="noreferrer" className="py-2 text-sm">
                GitHub
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="py-2 text-sm">
                LinkedIn
              </a>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}

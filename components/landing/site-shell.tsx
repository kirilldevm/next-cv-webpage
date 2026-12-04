"use client"

import { useState, type ReactNode } from "react"
import { MenuIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { ModeToggle } from "@/components/mode-toggle"
import { CursorGlow } from "@/components/landing/cursor-glow"
import { SidebarPanel } from "@/components/landing/sidebar-panel"
import { profile } from "@/lib/cv"

export function SiteShell({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="relative min-h-svh overflow-x-hidden">
      <CursorGlow />
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-72 border-r bg-background lg:flex">
        <SidebarPanel className="w-full" />
      </aside>
      <div className="fixed top-4 right-4 z-40 hidden lg:block">
        <ModeToggle className="bg-background/80 shadow-sm ring-1 ring-foreground/10 backdrop-blur" />
      </div>
      <header className="sticky top-0 z-40 flex h-14 items-center justify-between border-b bg-background/90 px-4 backdrop-blur lg:hidden">
        <a href="#top" className="flex items-center gap-2 font-heading text-sm font-semibold">
          <img src={profile.logo} alt="" className="size-7 rounded-md" />
          {profile.name}
        </a>
        <div className="flex items-center gap-1">
          <ModeToggle />
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger render={<Button variant="ghost" size="icon" />}>
              <MenuIcon />
              <span className="sr-only">Open menu</span>
            </SheetTrigger>
            <SheetContent side="left" className="p-0" showCloseButton>
              <SheetHeader className="sr-only">
                <SheetTitle>Menu</SheetTitle>
              </SheetHeader>
              <SidebarPanel onNavigate={() => setOpen(false)} />
            </SheetContent>
          </Sheet>
        </div>
      </header>
      <div className="lg:pl-72">{children}</div>
    </div>
  )
}

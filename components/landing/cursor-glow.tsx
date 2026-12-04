"use client"

import { useEffect, useRef } from "react"

export function CursorGlow() {
  const ball = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const node = ball.current
    if (!node) {
      return
    }

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (reduce.matches) {
      node.style.display = "none"
      return
    }

    let targetX = window.innerWidth * 0.6
    let targetY = window.innerHeight * 0.3
    let x = targetX
    let y = targetY
    let frame = 0

    function onMove(event: PointerEvent) {
      targetX = event.clientX
      targetY = event.clientY
    }

    function tick() {
      x += (targetX - x) * 0.12
      y += (targetY - y) * 0.12
      node!.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`
      frame = requestAnimationFrame(tick)
    }

    window.addEventListener("pointermove", onMove, { passive: true })
    frame = requestAnimationFrame(tick)

    return () => {
      window.removeEventListener("pointermove", onMove)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div
      ref={ball}
      aria-hidden
      className="pointer-events-none fixed top-0 left-0 z-0 size-80 rounded-full opacity-40 blur-3xl dark:opacity-55"
      style={{
        background:
          "radial-gradient(circle, oklch(0.78 0.16 52 / 0.55) 0%, oklch(0.62 0.18 258 / 0.35) 38%, transparent 70%)",
      }}
    />
  )
}

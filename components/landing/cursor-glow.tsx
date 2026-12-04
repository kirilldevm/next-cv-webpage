export function CursorGlow() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <span
        className="absolute -top-32 right-[8%] size-[42rem] rounded-full opacity-25 blur-3xl dark:opacity-20"
        style={{
          background:
            "radial-gradient(circle, oklch(0.78 0.16 52 / 0.45) 0%, oklch(0.62 0.18 258 / 0.22) 42%, transparent 70%)",
        }}
      />
      <span
        className="absolute -bottom-40 left-[28%] size-[36rem] rounded-full opacity-20 blur-3xl dark:opacity-16"
        style={{
          background:
            "radial-gradient(circle, oklch(0.62 0.18 258 / 0.4) 0%, oklch(0.78 0.16 52 / 0.18) 45%, transparent 72%)",
        }}
      />
    </div>
  )
}

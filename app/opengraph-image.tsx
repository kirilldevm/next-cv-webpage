import { ImageResponse } from "next/og"

import { profile } from "@/lib/cv"

export const alt = `${profile.name} — ${profile.title}`
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          height: "100%",
          width: "100%",
          alignItems: "center",
          background: "#2457d6",
          color: "white",
          padding: "72px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 220,
            height: 220,
            marginRight: 56,
            borderRadius: 48,
            background: "#1d46b5",
            fontSize: 96,
            fontWeight: 700,
            letterSpacing: "-4px",
          }}
        >
          KM
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.1 }}>{profile.name}</div>
          <div style={{ marginTop: 12, fontSize: 36, color: "#f5a524", fontWeight: 600 }}>
            {profile.title}
          </div>
          <div style={{ marginTop: 16, fontSize: 26, color: "rgba(255,255,255,0.82)" }}>
            TypeScript SaaS · NestJS · LLM integrations
          </div>
        </div>
      </div>
    ),
    size
  )
}

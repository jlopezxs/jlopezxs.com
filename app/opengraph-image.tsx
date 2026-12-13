import { ImageResponse } from "next/og"

import { site } from "@/lib/site"

export const alt = site.name
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background:
            "linear-gradient(145deg, #f6f8fa 0%, #e9eef2 42%, #dce4ea 100%)",
          color: "#152228",
          fontFamily: "Inter, system-ui, sans-serif",
        }}
      >
        <div style={{ fontSize: 28, letterSpacing: "0.18em", opacity: 0.55 }}>
          JLOPEZXS.COM
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{ fontSize: 64, fontWeight: 500, lineHeight: 1.05, maxWidth: 960 }}
          >
            {site.name}
          </div>
          <p style={{ marginTop: 28, fontSize: 30, lineHeight: 1.35, opacity: 0.72 }}>
            {site.headline}
          </p>
        </div>
        <p style={{ fontSize: 24, opacity: 0.55 }}>{site.location}</p>
      </div>
    ),
    { ...size },
  )
}
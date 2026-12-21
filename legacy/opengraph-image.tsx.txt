import { ImageResponse } from "next/og";
import { home, site } from "@/lib/site";

// Default social sharing image, generated at build time in the brand palette.
export const alt = `${site.name} — ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#252A2D",
        color: "#FFFFFF",
        padding: "72px 80px",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ width: 96, height: 4, background: "#B99A5B" }} />
        <div style={{ marginTop: 36, fontSize: 30, color: "#B99A5B" }}>{site.tagline}</div>
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 68,
          lineHeight: 1.08,
          letterSpacing: -1.5,
          maxWidth: 960,
        }}
      >
        {home.headline}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 30 }}>
        <div>{site.name}</div>
        <div style={{ color: "#C3C7C8" }}>yayandi.com</div>
      </div>
    </div>,
    size,
  );
}

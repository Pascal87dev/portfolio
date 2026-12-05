import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = `${site.name} · ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#0a7d4f", color: "#fff" }}>
        <div style={{ fontSize: 34, fontWeight: 700 }}>{site.brand}</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 84, fontWeight: 800, lineHeight: 1.05 }}>Votre site travaille. Même quand vous dormez.</div>
          <div style={{ fontSize: 34, opacity: 0.9 }}>{`${site.name} · ${site.role}`}</div>
        </div>
      </div>
    ),
    size,
  );
}

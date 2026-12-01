export const dynamic = "force-static";

import { ImageResponse } from "next/og";
import { ChairMark } from "./brand-mark";

export const alt = "ChairAdviser: independent chair and seating buying guides";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#1F2A33", color: "#F6F4F0" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
          <ChairMark size={120} />
          <div style={{ display: "flex", fontSize: 84, fontWeight: 700, letterSpacing: -2 }}>
            <span>Chair</span><span style={{ color: "#5FA98F" }}>Adviser</span>
          </div>
        </div>
        <div style={{ marginTop: 40, fontSize: 40, color: "rgba(246,244,240,0.75)" }}>Chairs, judged on the specs that decide comfort.</div>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 18, display: "flex", background: "repeating-linear-gradient(-45deg, #2F6F5E 0 22px, #1F2A33 22px 44px)" }} />
      </div>
    ),
    { ...size }
  );
}

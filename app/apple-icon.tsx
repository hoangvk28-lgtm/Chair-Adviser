export const dynamic = "force-static";

import { ImageResponse } from "next/og";
import { ChairMark } from "./brand-mark";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#1F2A33", borderRadius: 0 }}>
        <ChairMark size={140} />
      </div>
    ),
    { ...size }
  );
}

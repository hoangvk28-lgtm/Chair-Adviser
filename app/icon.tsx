export const dynamic = "force-static";

import { ImageResponse } from "next/og";
import { ChairMark } from "./brand-mark";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#1F2A33", borderRadius: 14 }}>
        <ChairMark size={54} />
      </div>
    ),
    { ...size }
  );
}

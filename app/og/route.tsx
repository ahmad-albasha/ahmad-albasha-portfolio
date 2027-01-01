import { ImageResponse } from "next/og";
import { site } from "@/data/site";
import { ogImage } from "@/lib/seo";

export const dynamic = "force-static";

// Social preview shared by every page (referenced from lib/seo.ts).
// Text stays in English: the OG renderer has no Arabic text shaping.
export function GET() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", position: "relative", overflow: "hidden", background: "#eff0ec", color: "#151716" }}>
        <div style={{ marginTop: 118, display: "flex", fontSize: 124, lineHeight: 1, letterSpacing: -5 }}>
          {site.name.en}
          <span style={{ color: "#d13a1a" }}>.</span>
        </div>
        <div style={{ marginTop: 30, display: "flex", fontSize: 38 }}>{site.role.en}</div>
        {/* The red arch that rises over the opening photograph on the home page */}
        <div style={{ position: "absolute", left: -200, top: 400, width: 1600, height: 1000, borderRadius: "50%", background: "#d13a1a", display: "flex" }} />
      </div>
    ),
    { width: ogImage.width, height: ogImage.height },
  );
}

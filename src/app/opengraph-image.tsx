import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name} · Unlock New Opportunities in the AI Revolution`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Social share image, generated at build time. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          color: "white",
          background:
            "radial-gradient(circle at 85% 15%, rgba(51,102,255,0.55), transparent 45%), radial-gradient(circle at 0% 100%, rgba(56,189,248,0.3), transparent 45%), linear-gradient(180deg, #060f27, #0b1a3d)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 18,
              background: "linear-gradient(135deg, #5b8cff, #1f4ff0)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 36,
              fontWeight: 800,
            }}
          >
            H
          </div>
          <div style={{ fontSize: 34, fontWeight: 700 }}>{site.name}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 68, fontWeight: 800, lineHeight: 1.08, maxWidth: 960 }}>
            Unlock New Opportunities in the AI Revolution
          </div>
          <div style={{ marginTop: 28, fontSize: 32, color: "#bcd3ff" }}>Connect. Collaborate. Grow With AI.</div>
        </div>
        <div style={{ display: "flex", gap: 16, fontSize: 24, color: "#c9d4ec" }}>
          <span>Manila, Philippines</span>
          <span>·</span>
          <span>United States & Canada</span>
          <span>·</span>
          <span>No programming experience required</span>
        </div>
      </div>
    ),
    size,
  );
}

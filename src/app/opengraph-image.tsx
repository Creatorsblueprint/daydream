import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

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
          backgroundColor: "#F7F1E7",
          color: "#111111",
          padding: "72px 84px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "18px",
              fontSize: "42px",
              fontWeight: 800,
              letterSpacing: "-0.03em",
            }}
          >
            <span>daydream.</span>
          </div>
          <div
            style={{
              fontSize: "16px",
              fontWeight: 700,
              letterSpacing: "0.24em",
              textTransform: "uppercase",
              color: "#064EF5",
            }}
          >
            BY CREATORSBLUEPRINT
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "76px",
              fontWeight: 800,
              lineHeight: 1.02,
              letterSpacing: "-0.035em",
            }}
          >
            You dream it. We build it.
          </div>
          <div
            style={{
              fontSize: "28px",
              color: "#3A3835",
              maxWidth: "860px",
            }}
          >
            Creative technology studio crafting websites, apps, SaaS platforms,
            and intelligent AI software.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "2px solid #E2D5C4",
            paddingTop: "24px",
            fontSize: "18px",
            fontWeight: 600,
            color: "#3A3835",
          }}
        >
          <span>Beautiful by design · Intelligent by engineering · Purposeful by default</span>
          <span style={{ color: "#064EF5" }}>Creative Technology Studio</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}

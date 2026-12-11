import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name} — Car & Bike Training, Jhalamand Circle, Jodhpur`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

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
          background: "linear-gradient(135deg, #0b1b2b 0%, #132b42 60%, #1d3a56 100%)",
          padding: "72px 80px",
          color: "#ffffff",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 18,
              border: "8px solid #ff7a00",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                width: 18,
                height: 18,
                borderRadius: 9999,
                background: "#ff7a00",
              }}
            />
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 34, fontWeight: 800, letterSpacing: -0.5 }}>
              Shiv Shakti
            </div>
            <div style={{ fontSize: 20, color: "#ffb877", letterSpacing: 2 }}>
              DRIVING SCHOOL · JODHPUR
            </div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 72,
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: -2,
              maxWidth: 950,
            }}
          >
            Learn to drive with confidence.
          </div>
          <div style={{ fontSize: 30, color: "#c8d6e5", maxWidth: 900 }}>
            Car &amp; two-wheeler training · Free trial class · RTO licence
            assistance
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 24,
            color: "#c8d6e5",
            borderTop: "1px solid rgba(255,255,255,0.15)",
            paddingTop: 26,
          }}
        >
          <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span
              style={{
                width: 10,
                height: 10,
                borderRadius: 9999,
                background: "#ff7a00",
              }}
            />
            Jhalamand Circle, Jodhpur
          </span>
          <span style={{ color: "#ff9a3d", fontWeight: 700 }}>
            {site.phoneDisplay}
          </span>
        </div>
      </div>
    ),
    size,
  );
}

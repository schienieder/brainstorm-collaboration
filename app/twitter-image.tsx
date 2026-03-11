import { ImageResponse } from "next/og";

export const alt = "BrainStorm — Collaborate Visually in Real Time";
export const size = {
  width: 1200,
  height: 600,
};
export const contentType = "image/png";

export default function TwitterImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          gap: 48,
          background: "linear-gradient(135deg, #09090b 0%, #18181b 50%, #09090b 100%)",
          padding: "0 80px",
          position: "relative",
        }}
      >
        {/* Dot grid background */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: 0.06,
            backgroundImage:
              "radial-gradient(circle, #a1a1aa 1.5px, transparent 1.5px)",
            backgroundSize: "32px 32px",
          }}
        />

        {/* Teal glow */}
        <div
          style={{
            position: "absolute",
            top: -60,
            left: "40%",
            width: 350,
            height: 350,
            borderRadius: "50%",
            background: "#14b8a6",
            opacity: 0.08,
            filter: "blur(80px)",
          }}
        />

        {/* Logo icon */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 120,
            height: 120,
            borderRadius: 28,
            background: "linear-gradient(135deg, #14b8a6 0%, #0f766e 100%)",
            flexShrink: 0,
            boxShadow: "0 0 60px rgba(20, 184, 166, 0.3)",
          }}
        >
          <span
            style={{
              fontSize: 76,
              fontWeight: 800,
              color: "white",
              lineHeight: 1,
            }}
          >
            B
          </span>
        </div>

        {/* Text content */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 12,
          }}
        >
          <div style={{ display: "flex", alignItems: "baseline" }}>
            <span
              style={{
                fontSize: 64,
                fontWeight: 800,
                color: "#fafafa",
                letterSpacing: "-0.02em",
              }}
            >
              Brain
            </span>
            <span
              style={{
                fontSize: 64,
                fontWeight: 800,
                background: "linear-gradient(90deg, #14b8a6, #06b6d4)",
                backgroundClip: "text",
                color: "transparent",
                letterSpacing: "-0.02em",
              }}
            >
              Storm
            </span>
          </div>
          <p style={{ fontSize: 24, color: "#a1a1aa", margin: 0 }}>
            A whiteboard for your wildest ideas.
          </p>
        </div>
      </div>
    ),
    { ...size }
  );
}

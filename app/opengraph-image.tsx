import { ImageResponse } from "next/og";

export const alt = "BrainStorm — Collaborate Visually in Real Time";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #09090b 0%, #18181b 50%, #09090b 100%)",
          position: "relative",
        }}
      >
        {/* Dot grid background */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: 0.08,
            backgroundImage:
              "radial-gradient(circle, #a1a1aa 1.5px, transparent 1.5px)",
            backgroundSize: "32px 32px",
          }}
        />

        {/* Decorative teal glow */}
        <div
          style={{
            position: "absolute",
            top: -100,
            right: 200,
            width: 400,
            height: 400,
            borderRadius: "50%",
            background: "#14b8a6",
            opacity: 0.07,
            filter: "blur(80px)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -80,
            left: 150,
            width: 300,
            height: 300,
            borderRadius: "50%",
            background: "#06b6d4",
            opacity: 0.06,
            filter: "blur(60px)",
          }}
        />

        {/* Logo icon */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 96,
            height: 96,
            borderRadius: 20,
            background: "linear-gradient(135deg, #14b8a6 0%, #0f766e 100%)",
            marginBottom: 32,
            boxShadow: "0 0 60px rgba(20, 184, 166, 0.3)",
          }}
        >
          <span
            style={{
              fontSize: 60,
              fontWeight: 800,
              color: "white",
              lineHeight: 1,
            }}
          >
            B
          </span>
        </div>

        {/* Title */}
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            gap: 0,
            marginBottom: 16,
          }}
        >
          <span
            style={{
              fontSize: 72,
              fontWeight: 800,
              color: "#fafafa",
              letterSpacing: "-0.02em",
            }}
          >
            Brain
          </span>
          <span
            style={{
              fontSize: 72,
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

        {/* Tagline */}
        <p
          style={{
            fontSize: 28,
            color: "#a1a1aa",
            maxWidth: 600,
            textAlign: "center",
            lineHeight: 1.4,
          }}
        >
          A whiteboard for your wildest ideas. Sketch together in real time.
        </p>

        {/* Bottom bar */}
        <div
          style={{
            position: "absolute",
            bottom: 40,
            display: "flex",
            alignItems: "center",
            gap: 24,
            color: "#52525b",
            fontSize: 18,
          }}
        >
          <span>Free</span>
          <span style={{ color: "#3f3f46" }}>·</span>
          <span>No sign-up needed</span>
          <span style={{ color: "#3f3f46" }}>·</span>
          <span>Works in any browser</span>
        </div>
      </div>
    ),
    { ...size }
  );
}

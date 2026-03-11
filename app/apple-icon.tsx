import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #14b8a6 0%, #0f766e 100%)",
          borderRadius: 36,
        }}
      >
        <span
          style={{
            fontSize: 120,
            fontWeight: 800,
            color: "white",
            lineHeight: 1,
          }}
        >
          B
        </span>
        <div
          style={{
            position: "absolute",
            top: 22,
            right: 30,
            width: 18,
            height: 18,
            borderRadius: "50%",
            background: "#5eead4",
            opacity: 0.9,
          }}
        />
      </div>
    ),
    { ...size }
  );
}

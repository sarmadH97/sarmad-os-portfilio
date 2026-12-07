import { ImageResponse } from "next/og";

export const alt = "Sarmad Hussain — Software Engineering, Full-stack & AI";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", width: "100%", height: "100%", padding: "80px", background: "#FEFAE0", color: "#111827" }}>
      <div style={{ color: "#8A5A2B", fontSize: 30 }}>Sarmad Hussain</div>
      <div style={{ fontSize: 64, fontWeight: 700, marginTop: 30 }}>Turning product ideas into scalable software and AI-enabled workflows.</div>
      <div style={{ fontSize: 26, marginTop: 40 }}>Full-stack engineering · AI development · Technical consulting</div>
    </div>, size,
  );
}

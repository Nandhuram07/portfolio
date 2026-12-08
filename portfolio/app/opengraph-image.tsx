import { ImageResponse } from "next/og";

export const alt = "Srinidhi Raman, Full-Stack & AI Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#0a090c", color: "#f6f3ee" }}>
        <div style={{ display: "flex", color: "#ffb020", fontSize: 28 }}>Full-Stack / AI Engineer</div>
        <div style={{ display: "flex", fontSize: 96, fontWeight: 700, marginTop: 16 }}>Srinidhi Raman</div>
        <div style={{ display: "flex", fontSize: 36, marginTop: 24, color: "#9c96a0" }}>LangGraph agents, MCP servers and Next.js products.</div>
      </div>
    ),
    size
  );
}

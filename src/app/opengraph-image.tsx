import { ImageResponse } from "next/og";
import { kpis, profile } from "@/content/profile";

export const alt = `${profile.name} · ${profile.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#f7f5f0", color: "#1a1a17", padding: 72 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 26, color: "#1f6f5c" }}>
          <div style={{ width: 18, height: 18, borderRadius: 9, background: "#1f6f5c" }} />
          All systems operational
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: -3 }}>{`${profile.name}.`}</div>
          <div style={{ fontSize: 36, color: "#5f5e57" }}>{profile.title}</div>
        </div>
        <div style={{ display: "flex", gap: 48, fontSize: 26, color: "#5f5e57" }}>
          {kpis.map((k) => (
            <div key={k.label} style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ display: "flex", fontSize: 44, fontWeight: 700, color: "#1a1a17" }}>
                {k.value}
                <span style={{ color: "#1f6f5c" }}>{k.suffix}</span>
              </span>
              <span>{k.label.split(" · ")[0]}</span>
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}

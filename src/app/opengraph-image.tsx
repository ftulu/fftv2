import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

export const alt = `${profile.name} · ${profile.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  // same Manrope as the site (static TTFs: the OG renderer cannot use the web font)
  const font = (w: string) => readFile(join(process.cwd(), `src/app/fonts/Manrope-${w}.ttf`));
  const [regular, bold] = await Promise.all([font("Regular"), font("Bold")]);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#f7f5f0", fontFamily: "Manrope", color: "#1a1a17", padding: 72 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 26, color: "#1f6f5c" }}>
          <div style={{ width: 18, height: 18, borderRadius: 9, background: "#1f6f5c" }} />
          {profile.location}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: -3 }}>{`${profile.name}.`}</div>
          <div style={{ fontSize: 36, color: "#5f5e57" }}>{profile.title}</div>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#5f5e57" }}>ServiceNow · ITIL 4 · Major Incident · Change & Problem Management</div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Manrope", data: regular, weight: 400, style: "normal" },
        { name: "Manrope", data: bold, weight: 700, style: "normal" },
      ],
    },
  );
}

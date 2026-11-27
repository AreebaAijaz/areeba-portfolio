import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { profile } from "@/lib/data";

export const runtime = "nodejs";
export const alt = `${profile.name} — ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Social-share card (used by LinkedIn, X, WhatsApp, Slack…). */
export default async function OgImage() {
  const photo = await readFile(path.join(process.cwd(), "public", "portrait.jpg"));
  const src = `data:image/jpeg;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "70px 80px",
          background: "linear-gradient(135deg, #fbfbfd 0%, #f1edff 55%, #e6f9fd 100%)",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 680 }}>
          <div style={{ display: "flex", fontSize: 26, color: "#6d4aff", letterSpacing: 4 }}>FULL-STACK AI ENGINEER</div>
          <div style={{ display: "flex", fontSize: 76, fontWeight: 700, color: "#0b0b14", marginTop: 18, lineHeight: 1.05 }}>
            {profile.name}
          </div>
          <div style={{ display: "flex", fontSize: 34, color: "#5b5b6e", marginTop: 24, lineHeight: 1.3 }}>
            AI agents, automations & full-stack apps that do real work.
          </div>
          <div style={{ display: "flex", gap: 12, marginTop: 36 }}>
            {["AI Agents", "n8n", "Next.js", "FastAPI", "RAG"].map((t) => (
              <div
                key={t}
                style={{
                  display: "flex",
                  fontSize: 22,
                  padding: "8px 18px",
                  borderRadius: 999,
                  border: "1px solid #d9d4f5",
                  background: "white",
                  color: "#0b0b14",
                }}
              >
                {t}
              </div>
            ))}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            width: 360,
            height: 360,
            borderRadius: 999,
            padding: 8,
            background: "linear-gradient(135deg, #6d4aff, #22c3ee)",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} width={344} height={344} style={{ borderRadius: 999, objectFit: "cover" }} alt="" />
        </div>
      </div>
    ),
    size
  );
}

import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { getContent } from "@/lib/content";

export const alt = "Name and headline from this portfolio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The preview shown when the site is shared, such as on LinkedIn or WhatsApp. */
export default async function PreviewImage() {
  const [{ settings }, font] = await Promise.all([
    getContent(),
    readFile(join(process.cwd(), "assets/host-grotesk-600.ttf")),
  ]);
  const { hero, site, strip } = settings;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "76px 80px",
        background: "#0E5A40",
        color: "#F0FFF0",
        fontFamily: "Host Grotesk",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 124, letterSpacing: -6, lineHeight: 1.1 }}>
          {site.name}
        </div>
        <div style={{ fontSize: 56, letterSpacing: -1.5, marginTop: 28 }}>
          {hero.lead}
        </div>
        <div style={{ fontSize: 56, letterSpacing: -1.5, color: "#86DDB4" }}>
          {hero.rolling[0]}
        </div>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          paddingTop: 32,
          borderTop: "2px solid #4B8A74",
          fontSize: 32,
        }}
      >
        <span>{strip.place}</span>
        <span>asishsingh.vercel.app</span>
      </div>
    </div>,
    {
      ...size,
      fonts: [{ name: "Host Grotesk", data: font, weight: 600 }],
    },
  );
}

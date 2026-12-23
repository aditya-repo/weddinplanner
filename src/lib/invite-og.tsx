import { ImageResponse } from "next/og";
import sharp from "sharp";
import { INVITE_BRAND } from "@/lib/invite-seo-utils";

export const INVITE_OG_SIZE = { width: 1200, height: 630 };

/** 1200x630 share image: portrait previews beside the title, so WhatsApp and Google never crop a card. */
export async function inviteOgImage(title: string, subtitle: string, thumbnails: string[]) {
  const shown = thumbnails.slice(0, 3);
  const single = shown.length === 1;
  const png = new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#fff7f7" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", flex: 1, padding: "0 56px" }}>
          <div style={{ display: "flex", width: 72, height: 8, background: "#cb202d", marginBottom: 32 }} />
          <div style={{ display: "flex", fontSize: single ? 64 : 56, lineHeight: 1.15, color: "#1f2937" }}>{title}</div>
          <div style={{ display: "flex", fontSize: 30, lineHeight: 1.35, color: "#4b5563", marginTop: 24 }}>{subtitle}</div>
          <div style={{ display: "flex", fontSize: 30, color: "#cb202d", marginTop: 40 }}>{INVITE_BRAND}</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 14, paddingRight: single ? 72 : 32 }}>
          {shown.map((src) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={src} src={src} alt="" width={single ? 315 : 214} height={single ? 560 : 380} style={{ borderRadius: 12 }} />
          ))}
        </div>
      </div>
    ),
    INVITE_OG_SIZE
  );
  // WhatsApp can skip large previews; a JPEG is several times smaller than the PNG.
  const jpg = await sharp(Buffer.from(await png.arrayBuffer())).jpeg({ quality: 82, mozjpeg: true }).toBuffer();
  return new Response(new Uint8Array(jpg), { headers: { "Content-Type": "image/jpeg", "Cache-Control": "public, max-age=86400" } });
}

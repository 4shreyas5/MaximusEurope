import { ImageResponse } from "next/og";
import { assertLocale, getDictionary } from "@/lib/i18n";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage({ params }: { params: Promise<{ lang: string }> }) {
  const lang = assertLocale((await params).lang);
  const tagline = getDictionary(lang).meta.tagline;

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
          gap: 28,
          background: "#f4f1ea",
          color: "#171714",
        }}
      >
        <svg width="96" height="48" viewBox="0 0 120 60" fill="none">
          <path
            d="M8 50 L34 10 L60 36 L86 10 L112 50"
            stroke="#456657"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span
          style={{
            fontSize: 28,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: "#6f6c64",
          }}
        >
          Maximus
        </span>
        <span
          style={{
            fontSize: 64,
            fontWeight: 300,
            letterSpacing: -1.5,
            textAlign: "center",
            maxWidth: 900,
            lineHeight: 1.1,
          }}
        >
          {tagline}
        </span>
      </div>
    ),
    { ...size }
  );
}

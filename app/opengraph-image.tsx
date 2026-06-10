import { ImageResponse } from "next/og";
import { GAME_NAME, GAME_TAGLINE } from "@/lib/config";

export const runtime = "edge";
export const alt = `${GAME_NAME} — daily historical figure guessing game`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Share squares restyled as the case verdict strip. */
const square = (color: string) => ({
  width: 52,
  height: 52,
  borderRadius: 6,
  backgroundColor: color,
  marginRight: 12,
});

/**
 * Social preview as a leaked case file: a paper dossier pinned to a dark
 * corkboard, CLASSIFIED header, red CASE FILE stamp. Inline styles only
 * (next/og requirement).
 */
export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#16100b",
          backgroundImage:
            "radial-gradient(900px 500px at 50% -10%, rgba(255,214,150,0.12), transparent 70%)",
        }}
      >
        {/* The paper dossier */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            backgroundColor: "#f4ead0",
            borderRadius: 8,
            padding: "52px 88px 44px",
            transform: "rotate(-1.2deg)",
            boxShadow: "0 24px 60px rgba(0,0,0,0.6)",
            position: "relative",
          }}
        >
          {/* Masking tape, top corners */}
          <div
            style={{
              position: "absolute",
              top: -14,
              left: 60,
              width: 120,
              height: 30,
              backgroundColor: "rgba(234,215,149,0.95)",
              transform: "rotate(-7deg)",
              boxShadow: "0 2px 4px rgba(0,0,0,0.3)",
            }}
          />
          <div
            style={{
              position: "absolute",
              top: -14,
              right: 60,
              width: 120,
              height: 30,
              backgroundColor: "rgba(234,215,149,0.95)",
              transform: "rotate(5deg)",
              boxShadow: "0 2px 4px rgba(0,0,0,0.3)",
            }}
          />
          {/* Red stamp, top right */}
          <div
            style={{
              position: "absolute",
              top: 26,
              right: -36,
              display: "flex",
              border: "5px solid #b03326",
              borderRadius: 8,
              color: "#b03326",
              padding: "6px 18px",
              fontSize: 30,
              fontWeight: 700,
              letterSpacing: 6,
              textTransform: "uppercase",
              transform: "rotate(10deg)",
            }}
          >
            Case file
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 26,
              letterSpacing: 14,
              color: "#b03326",
              textTransform: "uppercase",
            }}
          >
            ★ Classified ★
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 10,
              fontSize: 96,
              fontWeight: 700,
              color: "#2a2014",
            }}
          >
            {GAME_NAME}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 14,
              fontSize: 32,
              color: "#6d5d45",
              textAlign: "center",
            }}
          >
            {GAME_TAGLINE}
          </div>
          <div style={{ display: "flex", marginTop: 40 }}>
            <div style={square("#b03326")} />
            <div style={square("#b03326")} />
            <div style={square("#2f6e4f")} />
            <div style={{ ...square("#e6d8b4") }} />
            <div style={{ ...square("#e6d8b4"), marginRight: 0 }} />
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 30,
              fontSize: 24,
              letterSpacing: 4,
              color: "#6d5d45",
              textTransform: "uppercase",
            }}
          >
            A new case is pinned every day · free to play
          </div>
        </div>
      </div>
    ),
    size,
  );
}

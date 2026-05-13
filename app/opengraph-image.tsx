import { ImageResponse } from "next/og";

export const alt = "Maybe — a Taoist parable";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  // Pull a Spectral Italic TTF from the google/fonts public mirror so the OG
  // card uses the same face as the live site instead of a generic serif.
  const spectralItalic = await fetch(
    "https://raw.githubusercontent.com/google/fonts/main/ofl/spectral/Spectral-Italic.ttf",
  ).then((r) => r.arrayBuffer());

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#f3eee2",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "Spectral",
          color: "#1f1b16",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse at 20% 10%, rgba(180,150,100,0.08) 0%, transparent 50%), radial-gradient(ellipse at 80% 80%, rgba(120,80,40,0.07) 0%, transparent 50%)",
          }}
        />
        <div
          style={{
            fontSize: 260,
            fontStyle: "italic",
            letterSpacing: "-0.025em",
            lineHeight: 1,
          }}
        >
          Maybe
        </div>
        <div
          style={{
            marginTop: 36,
            fontSize: 28,
            fontStyle: "italic",
            letterSpacing: "0.18em",
            textTransform: "lowercase",
            color: "#6b6358",
          }}
        >
          a taoist parable
        </div>
        <div
          style={{
            position: "absolute",
            bottom: 36,
            right: 48,
            fontSize: 22,
            fontStyle: "italic",
            letterSpacing: "0.2em",
            textTransform: "lowercase",
            color: "#a39786",
          }}
        >
          maybe.pub
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: "Spectral",
          data: spectralItalic,
          style: "italic",
          weight: 300,
        },
      ],
    },
  );
}

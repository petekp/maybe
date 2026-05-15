import { ImageResponse } from "next/og";

export const alt = "Maybe — a Taoist parable";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Fetch a subset of a Google Font containing just the glyphs we need. The
// css2 API returns a stylesheet whose font URL points to a TTF (when called
// with a legacy User-Agent); the body of that file is what satori wants.
// Using `text=` keeps the payload small — for 未必 it's a couple hundred bytes
// instead of the ~15MB full Noto Serif TC.
async function fetchSubsetFont(
  family: string,
  text: string,
  weight: number,
): Promise<ArrayBuffer> {
  const cssUrl = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(
    family,
  )}:wght@${weight}&text=${encodeURIComponent(text)}`;
  const css = await fetch(cssUrl, {
    // This UA forces Google Fonts to serve TTF instead of woff2 (which satori
    // does not parse).
    headers: { "User-Agent": "Mozilla/5.0 (compatible; MSIE 9.0)" },
  }).then((r) => r.text());
  const match = css.match(/src:\s*url\(([^)]+)\)/);
  if (!match) throw new Error(`Could not parse font URL from CSS for ${family}`);
  return fetch(match[1]).then((r) => r.arrayBuffer());
}

export default async function Image() {
  const [spectralItalic, notoSerifTC] = await Promise.all([
    fetch(
      "https://raw.githubusercontent.com/google/fonts/main/ofl/spectral/Spectral-Italic.ttf",
    ).then((r) => r.arrayBuffer()),
    fetchSubsetFont("Noto Serif TC", "未必", 300),
  ]);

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
            fontFamily: "NotoSerifTC",
            fontSize: 132,
            letterSpacing: "0.08em",
            lineHeight: 1,
            color: "#1f1b16",
          }}
        >
          未必
        </div>
        <div
          style={{
            marginTop: 28,
            fontSize: 220,
            fontStyle: "italic",
            letterSpacing: "-0.025em",
            lineHeight: 1,
            color: "#a33d2a",
          }}
        >
          Maybe
        </div>
        <div
          style={{
            marginTop: 28,
            fontSize: 26,
            fontStyle: "italic",
            letterSpacing: "0.22em",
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
        {
          name: "NotoSerifTC",
          data: notoSerifTC,
          style: "normal",
          weight: 300,
        },
      ],
    },
  );
}

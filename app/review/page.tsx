import fs from "node:fs";
import path from "node:path";

// Cache-bust based on the file mtime, so re-keying always shows fresh.
function bust(p: string) {
  try {
    const abs = path.join(process.cwd(), "public", p.replace(/^\//, ""));
    return `${p}?v=${fs.statSync(abs).mtimeMs | 0}`;
  } catch {
    return p;
  }
}

const CELLS = [
  { id: "sengai-mono", abs: "Sengai", color: "mono" },
  { id: "sengai-seal", abs: "Sengai", color: "seal" },
  { id: "muqi-mono", abs: "Mu Qi", color: "mono" },
  { id: "muqi-seal", abs: "Mu Qi", color: "seal" },
  { id: "tohaku-mono", abs: "Tōhaku", color: "mono" },
  { id: "tohaku-seal", abs: "Tōhaku", color: "seal" },
];

const COMPARE = [
  {
    id: "sengai-seal",
    label: "horse · sengai-seal",
    rawSrc: "/explorations/sengai-seal.png",
  },
  {
    id: "test-farmer",
    label: "farmer (sanity test)",
    rawSrc: "/beats/test-farmer.png",
  },
];

export default function ReviewPage() {
  return (
    <main className="review">
      <header className="review-head">
        <h1>Background blending</h1>
        <p>
          The seal lives in cols 1 &amp; 2 by design (raw source PNG). Only{" "}
          <strong>col 3 (keyed)</strong> should be free of both the cream patch
          and the vermillion stamp.
        </p>
      </header>

      <div className="compare-grid">
        {COMPARE.map((c) => (
          <section key={c.id} className="compare-row">
            <h2>{c.label}</h2>
            <div className="compare-cells">
              <figure className="compare-cell">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={bust(c.rawSrc)}
                  alt={`${c.id} raw multiply`}
                  className="multiply"
                />
                <figcaption>raw + multiply (seal present, by design)</figcaption>
              </figure>
              <figure className="compare-cell">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={bust(c.rawSrc)} alt={`${c.id} raw no blend`} />
                <figcaption>raw + no blend (seal present, by design)</figcaption>
              </figure>
              <figure className="compare-cell">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={bust(`/illustrations/${c.id}.png`)}
                  alt={`${c.id} keyed alpha`}
                />
                <figcaption>keyed alpha — seal stripped, paper stripped</figcaption>
              </figure>
            </div>
          </section>
        ))}
      </div>

      <hr className="rule" />

      <header className="review-head">
        <h1>Original exploration grid</h1>
        <p>The six style cells for reference.</p>
      </header>
      <div className="review-grid">
        {CELLS.map((c) => (
          <figure key={c.id} className="review-cell">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={bust(`/explorations/${c.id}.png`)} alt={c.id} />
            <figcaption>
              <span className="abs">{c.abs}</span>
              <span className="dot">·</span>
              <span className="color">{c.color}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </main>
  );
}

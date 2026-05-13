import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "On origins",
  description:
    "Notes on the lineage of the Taoist parable at maybe.pub — from the Daodejing through the Huainanzi to the modern English retelling.",
};

export default function Origins() {
  return (
    <main className="origins">
      <article>
        <header>
          <h1>On origins</h1>
          <p className="origins-sub">notes on the lineage of this parable</p>
        </header>

        <section>
          <p>
            The parable is older than its English retellings. Its conceptual
            root is chapter 58 of the <em>Daodejing</em>:
          </p>
          <blockquote lang="zh-Hant">
            禍兮福之所倚，福兮禍之所伏。
          </blockquote>
          <p className="origins-gloss">
            <em>
              Misfortune is what fortune leans on; fortune is what misfortune
              hides within.
            </em>
          </p>
        </section>

        <section>
          <p>
            The earliest extant narrative form appears in chapter 18
            (<span lang="zh-Hant">人間訓</span>) of the <em>Huainanzi</em>, a
            Han-dynasty compendium presented at court around 139 BCE. In that
            text the protagonist is &ldquo;a man near the frontier skilled in
            techniques&rdquo;
            (<span lang="zh-Hant">近塞上之人有善術者</span>), and the speaker
            of each reversal is his father. The refrain is not
            &ldquo;maybe&rdquo; but a stronger predictive formula —{" "}
            <em>how could this not be a blessing?</em> — echoing the{" "}
            <em>Daodejing</em>.
          </p>
        </section>

        <section>
          <p>
            In Chinese the anecdote was later compressed into the proverb{" "}
            <span lang="zh-Hant">塞翁失馬</span> (&ldquo;the old man of the
            frontier lost his horse&rdquo;), often expanded as{" "}
            <span lang="zh-Hant">塞翁失馬，安知非福</span>. The proverb is
            later than the <em>Huainanzi</em> text itself.
          </p>
        </section>

        <section>
          <p>
            The &ldquo;Chinese farmer&rdquo; who answers &ldquo;maybe&rdquo;
            is a 20th-century English retelling, most associated with Alan
            Watts. This page sits in that lineage — accessible, modern,
            looser than the Han original — with one small step back toward
            the source: an old man near the frontier rather than a farmer,
            echoing <span lang="zh-Hant">塞翁</span>.
          </p>
        </section>

        <nav className="origins-nav">
          <a href="/">← back to the parable</a>
        </nav>
      </article>
    </main>
  );
}

import Image from "next/image";
import SnapToggle from "./SnapToggle";

function Illustration({
  src,
  alt,
  priority,
}: {
  src: string;
  alt: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={src}
      alt={alt}
      width={1024}
      height={1024}
      className="beat-illustration"
      priority={priority}
    />
  );
}

export default function Home() {
  return (
    <main>
      <SnapToggle />
      <aside className="sr-only">
        <h1>Maybe — a Taoist parable</h1>
        <p className="text-pretty">
          This page presents a modern English retelling of the classic
          Taoist parable variously known as “Maybe yes, maybe no,” “Maybe
          so, maybe not,” “The farmer and the horse,” “The Taoist farmer,”
          “Sai Weng’s horse,” or by its Chinese name 塞翁失馬 (Sai Weng
          shi ma — “Sai Weng lost his horse”). The conceptual root of the
          parable is chapter 58 of the Daodejing, where misfortune and
          fortune are described as folding into each other. Its earliest
          extant narrative form appears in chapter 18 of the Huainanzi, a
          Han-dynasty compendium presented at court around 139 BCE. The
          “Chinese farmer” and the refrain “Maybe” are a 20th-century
          English retelling, most associated with Alan Watts; this page
          sits in that retelling lineage. It illustrates a central Taoist
          principle: that no single event can be judged good or bad on its
          own.
        </p>
      </aside>

      <article className="story">
        <section className="beat beat--illustrated">
          <Illustration
            src="/illustrations/01-farmer.png"
            alt="Sumi-e ink brushwork of an old stooped man with a long staff"
            priority
          />
          <p className="text-balance">
            There was once an old man who lived on the edge of the frontier.
          </p>
        </section>

        <section className="beat beat--illustrated">
          <Illustration
            src="/illustrations/02-horse.png"
            alt="Sumi-e ink brushwork of a single horse mid-gallop"
          />
          <p className="text-balance">One day, his horse ran away.</p>
        </section>

        <section className="beat">
          <p className="text-balance">
            <span className="neighbors">
              &ldquo;Such bad luck,&rdquo; the neighbors said.
            </span>
            <span className="farmer">
              &ldquo;Maybe,&rdquo; the old man replied.
            </span>
          </p>
        </section>

        <section className="beat beat--illustrated">
          <Illustration
            src="/illustrations/03-many-horses.png"
            alt="Sumi-e ink brushwork of three horses moving together as a small herd"
          />
          <p className="text-balance">
            The next morning, the horse returned&nbsp;— bringing with it
            three wild horses.
          </p>
        </section>

        <section className="beat">
          <p className="text-balance">
            <span className="neighbors">
              &ldquo;How wonderful,&rdquo; the neighbors exclaimed.
            </span>
            <span className="farmer">
              &ldquo;Maybe,&rdquo; said the old man.
            </span>
          </p>
        </section>

        <section className="beat beat--illustrated">
          <Illustration
            src="/illustrations/04-falling-son.png"
            alt="Sumi-e ink brushwork of a figure mid-fall from a rearing horse"
          />
          <p className="text-balance">
            The following day, his son tried to ride one of the wild horses. He
            was thrown, and broke his leg.
          </p>
        </section>

        <section className="beat">
          <p className="text-balance">
            <span className="neighbors">
              &ldquo;What misfortune,&rdquo; said the neighbors.
            </span>
            <span className="farmer">
              &ldquo;Maybe,&rdquo; answered the old man.
            </span>
          </p>
        </section>

        <section className="beat beat--illustrated">
          <Illustration
            src="/illustrations/05-officials.png"
            alt="Sumi-e ink brushwork of a column of military officials with conical hats and tall spears"
          />
          <p className="text-balance">
            The day after, military officials came to draft young men into the
            army. Seeing the son&rsquo;s broken leg, they passed him by.
          </p>
        </section>

        <section className="beat">
          <p className="text-balance">
            <span className="neighbors">
              &ldquo;How fortunate,&rdquo; the neighbors said.
            </span>
            <span className="farmer">
              &ldquo;Maybe,&rdquo; said the old man.
            </span>
          </p>
        </section>
      </article>

      <section className="closing">
        <div className="closing-mark" lang="zh-Hant">
          未必
        </div>
        <div className="closing-subtitle">
          <span className="closing-pinyin">wèi bì</span>
          <span className="closing-sep" aria-hidden="true">·</span>
          <span className="closing-gloss">not necessarily</span>
        </div>
      </section>

      <section className="origins" id="origins">
        <header>
          <h2>lineage</h2>
        </header>

        <section>
          <p className="text-pretty">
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
          <p className="text-pretty">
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
          <p className="text-pretty">
            In Chinese the anecdote was later compressed into the proverb{" "}
            <span lang="zh-Hant">塞翁失馬</span> (&ldquo;the old man of the
            frontier lost his horse&rdquo;), often expanded as{" "}
            <span lang="zh-Hant">塞翁失馬，安知非福</span>. The proverb is
            later than the <em>Huainanzi</em> text itself.
          </p>
        </section>

        <section>
          <p className="text-pretty">
            The &ldquo;Chinese farmer&rdquo; who answers &ldquo;maybe&rdquo;
            is a 20th-century English retelling, most associated with Alan
            Watts. This page sits in that lineage — accessible, modern,
            looser than the Han original — with one small step back toward
            the source: an old man near the frontier rather than a farmer,
            echoing <span lang="zh-Hant">塞翁</span>.
          </p>
        </section>

        <footer className="byline">
          Site created by{" "}
          <a href="https://pete.design" rel="author">
            Pete
          </a>{" "}
          and{" "}
          <a href="https://claude.ai" rel="external">
            Claude
          </a>
          .
        </footer>
      </section>
    </main>
  );
}

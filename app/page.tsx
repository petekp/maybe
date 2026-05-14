import Image from "next/image";

function Illustration({ src, alt }: { src: string; alt: string }) {
  return (
    <Image
      src={src}
      alt={alt}
      width={1024}
      height={1024}
      className="beat-illustration"
    />
  );
}

export default function Home() {
  return (
    <main>
      <aside className="sr-only">
        <h2>About this parable</h2>
        <p>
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

      <section className="hero">
        <div>
          <h1 className="hero-title">Maybe</h1>
          <p className="hero-subtitle">a taoist parable</p>
        </div>
        <span className="hero-scroll-hint" aria-hidden="true">
          ↓ scroll
        </span>
      </section>

      <article className="story">
        <section className="beat beat--illustrated">
          <Illustration
            src="/illustrations/01-farmer.png"
            alt="Sumi-e ink brushwork of an old stooped man with a long staff"
          />
          <p>
            There was once an old man who lived on the edge of the frontier.
          </p>
        </section>

        <section className="beat beat--illustrated">
          <Illustration
            src="/illustrations/02-horse.png"
            alt="Sumi-e ink brushwork of a single horse mid-gallop"
          />
          <p>One day, his horse ran away.</p>
        </section>

        <section className="beat">
          <p>
            <span className="neighbors">
              &ldquo;Such bad luck,&rdquo; the neighbors said.
            </span>
            <span className="farmer">
              &ldquo;<span className="maybe">Maybe</span>,&rdquo; the old man
              replied.
            </span>
          </p>
        </section>

        <section className="beat beat--illustrated">
          <Illustration
            src="/illustrations/03-many-horses.png"
            alt="Sumi-e ink brushwork of three horses moving together as a small herd"
          />
          <p>
            The next morning, the horse returned — bringing with it three wild
            horses.
          </p>
        </section>

        <section className="beat">
          <p>
            <span className="neighbors">
              &ldquo;How wonderful,&rdquo; the neighbors exclaimed.
            </span>
            <span className="farmer">
              &ldquo;<span className="maybe">Maybe</span>,&rdquo; said the old
              man.
            </span>
          </p>
        </section>

        <section className="beat beat--illustrated">
          <Illustration
            src="/illustrations/04-falling-son.png"
            alt="Sumi-e ink brushwork of a figure mid-fall from a rearing horse"
          />
          <p>
            The following day, his son tried to ride one of the wild horses. He
            was thrown, and broke his leg.
          </p>
        </section>

        <section className="beat">
          <p>
            <span className="neighbors">
              &ldquo;What misfortune,&rdquo; said the neighbors.
            </span>
            <span className="farmer">
              &ldquo;<span className="maybe">Maybe</span>,&rdquo; answered the
              old man.
            </span>
          </p>
        </section>

        <section className="beat beat--illustrated">
          <Illustration
            src="/illustrations/05-officials.png"
            alt="Sumi-e ink brushwork of a column of military officials with conical hats and tall spears"
          />
          <p>
            The day after, military officials came to draft young men into the
            army. Seeing the son&rsquo;s broken leg, they passed him by.
          </p>
        </section>

        <section className="beat">
          <p>
            <span className="neighbors">
              &ldquo;How fortunate,&rdquo; the neighbors said.
            </span>
            <span className="farmer">
              &ldquo;<span className="maybe">Maybe</span>,&rdquo; said the old
              man.
            </span>
          </p>
        </section>
      </article>

      <section className="closing">
        <div className="closing-mark" lang="zh-Hant">
          未必
        </div>
        <div className="closing-subtitle">
          <div className="closing-pinyin">wèi bì</div>
          <div className="closing-gloss">not necessarily</div>
        </div>
        <a className="closing-origins" href="/origins">
          on origins
        </a>
      </section>

    </main>
  );
}

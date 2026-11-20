import Link from "next/link";
import Figure from "@/components/Figure";
import { Parallax, Reveal, ScrollWords } from "@/components/Motion";
import { PostGrid, Specs } from "@/components/Bits";
import { artist, images, works } from "@/lib/content";

const columns = [
  { speed: -0.05, cls: "col-edge", items: [
    { img: images.process1 }, { img: images.process4 }, { img: images.process3 },
  ] },
  { speed: 0.04, cls: "col-main col-a", items: [
    { img: images.blueFace, caption: "Blue Headwrap, detail" }, { img: images.embraceWrapper }, { img: images.fabricPile, caption: "Offcuts, waiting" },
  ] },
  { speed: -0.1, cls: "col-main col-b", items: [
    { img: images.blue, caption: "Blue Headwrap, 2025", preload: true }, { img: images.embraceArm }, { img: images.studioWall },
  ] },
  { speed: 0.08, cls: "col-main col-c", items: [
    { img: images.embrace, caption: "Embrace" }, { img: images.blueLeaves }, { img: images.embraceGround },
  ] },
  { speed: -0.03, cls: "col-edge", items: [
    { img: images.embraceSleeve }, { img: images.process2 }, { img: images.embraceFace },
  ] },
];

const statement = "Theophilus is a fabric collage artist who turns discarded cloth into portraits of".split(" ")
  .map((text) => ({ text, accent: text === "Theophilus" }))
  .concat(
    ["tenderness,", "memory,", "resilience"].map((text) => ({ text, accent: true })),
    [{ text: "and", accent: false }, { text: "second", accent: true }, { text: "chances.", accent: true }],
  );

export default function Home() {
  const feature = works[0];

  return (
    <>
      <section className="hero">
        <div className="hero-head">
          <h1 className="hero-name">
            Theophilus<span className="hero-surname">Agwunwa</span>
          </h1>
          <p className="hero-intro">
            Fabric collage artist.
            <br />
            Portraits pieced from cloth — {artist.base}.
          </p>
        </div>
        <div className="collage" aria-label="Selected images">
          {columns.map((c, i) => (
            <Parallax key={i} speed={c.speed} className={`collage-col ${c.cls}`}>
              {c.items.map((it, j) => (
                <Figure
                  key={j}
                  img={it.img}
                  caption={"caption" in it ? it.caption : undefined}
                  preload={"preload" in it && !!it.preload}
                  sizes="(max-width: 800px) 50vw, 25vw"
                />
              ))}
            </Parallax>
          ))}
        </div>
      </section>

      <Link href="/journal/cultured-culture" className="ticker" aria-label="Now showing: Cultured Culture at Transcorp Hilton, Abuja, 19–20 November 2026">
        <div className="ticker-track" aria-hidden>
          {Array.from({ length: 2 }).map((_, k) => (
            <span key={k}>
              <b>Now showing</b> Cultured Culture <i>✳</i> Transcorp Hilton, Abuja <i>✳</i> 19–20 November 2026 <i>✳</i>{" "}
              <b>Now showing</b> Cultured Culture <i>✳</i> Transcorp Hilton, Abuja <i>✳</i> 19–20 November 2026 <i>✳</i>{" "}
            </span>
          ))}
        </div>
      </Link>

      <section className="statement">
        <ScrollWords words={statement} className="statement-text" />
      </section>

      <section className="selected">
        <div className="rule-row">
          <span className="label">Selected work</span>
          <Link href="/works" className="label link">All works →</Link>
        </div>
        <div className="feature">
          <Reveal className="feature-media">
            <Figure img={feature.cover} sizes="(max-width: 800px) 100vw, 55vw" />
          </Reveal>
          <div className="feature-body">
            <h2 className="feature-title">
              {feature.title} <em>{feature.subtitle}</em>
            </h2>
            <div className="prose-serif">
              {feature.lede.slice(0, 2).map((p) => <p key={p}>{p}</p>)}
            </div>
            <div className="feature-thumbs">
              {feature.details.map((d) => (
                <Figure key={d.src} img={d} sizes="200px" />
              ))}
            </div>
            <Specs work={feature} />
            <Link href={`/works/${feature.slug}`} className="btn">View the work →</Link>
          </div>
        </div>
      </section>

      <section className="studio">
        <div className="studio-copy">
          <p className="label">From the studio</p>
          <h2 className="studio-title">
            From trash <em>to treasure.</em>
          </h2>
          <p className="studio-text">
            Most of what we call trash still has value. These fabric pieces were once thrown away — here they&rsquo;re given a second life.
          </p>
          <Link href="/journal/from-trash-to-treasure" className="label link">Read the reflection →</Link>
        </div>
        <Reveal className="studio-media">
          <Figure img={images.studio} caption={`@${artist.handle} — the studio, Abuja`} sizes="(max-width: 800px) 100vw, 40vw" />
        </Reveal>
      </section>

      <section className="journal-home">
        <h2 className="section-title">Journal</h2>
        <PostGrid />
        <div className="center">
          <Link href="/journal" className="btn">All journal</Link>
        </div>
      </section>
    </>
  );
}

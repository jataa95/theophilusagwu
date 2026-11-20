import type { Metadata } from "next";
import Link from "next/link";
import Figure from "@/components/Figure";
import { artist, images } from "@/lib/content";

export const metadata: Metadata = { title: "About" };

const themes = ["Tenderness", "Memory", "Resilience", "Second chances"];

export default function AboutPage() {
  return (
    <section className="page about">
      <div className="about-layout">
        <div>
          <p className="label">About</p>
          <h1 className="about-name">
            Theophilus <em>Agwunwa</em>
          </h1>
          <p className="about-role">Fabric collage artist — {artist.base}</p>
          <div className="about-body">
            <p>
              Theophilus Agwunwa is a fabric collage artist based in Abuja, Nigeria. He builds portraits entirely from cloth —
              wax prints, Ankara and the offcuts left behind on tailors&rsquo; floors — cut by hand and glued, piece by piece,
              until a face emerges from hundreds of patterns.
            </p>
            <p>
              His subjects are intimate: a mother holding a sleeping child, two children laughing, a woman in a blue
              leaf-print headwrap. His practice is a quiet argument that nothing is truly wasted — that what has been
              discarded can be <Link href="/journal/from-trash-to-treasure">given a second life</Link>.
            </p>
          </div>
        </div>
        <Figure img={images.studio} caption="In the studio" sizes="(max-width: 800px) 100vw, 35vw" />
      </div>
      <ol className="themes">
        {themes.map((t, i) => (
          <li key={t}>
            <span className="label">{String(i + 1).padStart(2, "0")}</span>
            <span className="theme">{t}</span>
          </li>
        ))}
      </ol>
      <div className="about-ctas">
        <Link href="/works" className="btn">View works</Link>
        <Link href="/contact" className="btn btn-ghost">Commissions &amp; enquiries</Link>
      </div>
    </section>
  );
}

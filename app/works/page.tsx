import type { Metadata } from "next";
import Link from "next/link";
import Figure from "@/components/Figure";
import { Reveal } from "@/components/Motion";
import { works } from "@/lib/content";

export const metadata: Metadata = { title: "Works" };

export default function WorksPage() {
  return (
    <section className="page">
      <h1 className="page-title">
        Wor<em>ks</em>
      </h1>
      <div className="works-grid">
        {works.map((w, i) => (
          <Reveal key={w.slug} as="article" delay={i * 120} className="work-card">
            <Link href={`/works/${w.slug}`}>
              <Figure img={w.cover} sizes="(max-width: 800px) 100vw, 50vw" preload={i === 0} />
              <div className="work-meta">
                <h2>
                  {w.title} <em>{w.subtitle}</em>
                </h2>
                <p className="label">{[w.year, w.medium].filter(Boolean).join(" — ")}</p>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

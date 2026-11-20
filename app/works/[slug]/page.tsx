import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Figure from "@/components/Figure";
import { Specs } from "@/components/Bits";
import { Reveal } from "@/components/Motion";
import { getWork, works } from "@/lib/content";

export function generateStaticParams() {
  return works.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: PageProps<"/works/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const w = getWork(slug);
  return w ? { title: `${w.title} ${w.subtitle ?? ""}`.trim(), openGraph: { images: [w.cover.src] } } : {};
}

export default async function WorkPage({ params }: PageProps<"/works/[slug]">) {
  const { slug } = await params;
  const w = getWork(slug);
  if (!w) notFound();
  const i = works.indexOf(w);
  const next = works[(i + 1) % works.length];

  return (
    <article className="page work">
      <div className="work-layout">
        <div className="work-media">
          <Figure img={w.cover} sizes="(max-width: 800px) 100vw, 58vw" preload />
          {w.details.map((d, k) => (
            <Reveal key={d.src} delay={k * 80}>
              <Figure img={d} caption="Detail" sizes="(max-width: 800px) 100vw, 58vw" />
            </Reveal>
          ))}
        </div>
        <aside className="work-info">
          <p className="label">
            <Link href="/works" className="link">← Works</Link>
          </p>
          <h1 className="feature-title">
            {w.title} <em>{w.subtitle}</em>
          </h1>
          <div className="prose-serif">
            {w.lede.map((p) => <p key={p}>{p}</p>)}
          </div>
          <Specs work={w} />
          <Link href="/contact" className="btn">Enquire about this work →</Link>
        </aside>
      </div>
      {next.slug !== w.slug && (
        <Link href={`/works/${next.slug}`} className="next-link">
          <span className="label">Next work</span>
          <span className="next-title">
            {next.title} <em>{next.subtitle}</em> →
          </span>
        </Link>
      )}
    </article>
  );
}

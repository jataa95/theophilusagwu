import Link from "next/link";
import Figure from "@/components/Figure";
import { Reveal } from "@/components/Motion";
import { posts, type Work } from "@/lib/content";

export function Specs({ work }: { work: Work }) {
  const rows = [
    ["Year", work.year],
    ["Medium", work.medium],
    ["Dimensions", work.dimensions],
    ["Edition", work.edition],
  ].filter(([, v]) => v);
  return (
    <dl className="specs">
      {rows.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}

export function PostGrid() {
  return (
    <div className="post-grid">
      {posts.map((p, i) => (
        <Reveal key={p.slug} as="article" delay={i * 90} className="post-card">
          <Link href={`/journal/${p.slug}`}>
            <Figure img={p.cover} sizes="(max-width: 800px) 100vw, 33vw" />
            <p className="label">{p.kind}</p>
            <h3>{p.title}</h3>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}

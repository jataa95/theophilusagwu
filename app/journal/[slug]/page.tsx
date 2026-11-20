import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Figure from "@/components/Figure";
import { getPost, posts } from "@/lib/content";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/journal/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getPost(slug);
  return p ? { title: p.title, openGraph: { images: [p.cover.src] } } : {};
}

export default async function PostPage({ params }: PageProps<"/journal/[slug]">) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) notFound();

  return (
    <article className="page post">
      <header className="post-head">
        <p className="label">
          <Link href="/journal" className="link">← Journal</Link> &nbsp;/&nbsp; {p.kind} &nbsp;/&nbsp; {p.date}
        </p>
        <h1 className="post-title">{p.title}</h1>
      </header>
      <div className="post-layout">
        <Figure img={p.cover} sizes="(max-width: 800px) 100vw, 45vw" preload />
        <div className="post-body prose-serif">
          {p.body.map((t) => <p key={t}>{t}</p>)}
        </div>
      </div>
      {p.gallery && (
        <div className="post-gallery">
          {p.gallery.map((g) => (
            <Figure key={g.src} img={g} sizes="(max-width: 800px) 100vw, 33vw" />
          ))}
        </div>
      )}
    </article>
  );
}

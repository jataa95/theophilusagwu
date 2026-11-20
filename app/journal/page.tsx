import type { Metadata } from "next";
import { PostGrid } from "@/components/Bits";

export const metadata: Metadata = { title: "Journal" };

export default function JournalPage() {
  return (
    <section className="page">
      <h1 className="page-title">
        Jour<em>nal</em>
      </h1>
      <p className="page-lede">Reflections, process and exhibitions from the studio.</p>
      <PostGrid />
    </section>
  );
}

import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page">
      <h1 className="page-title">
        Lost <em>thread.</em>
      </h1>
      <p className="page-lede">This page has been cut from the cloth.</p>
      <Link href="/" className="btn">Back home</Link>
    </section>
  );
}

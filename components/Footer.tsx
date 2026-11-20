import Link from "next/link";
import { artist, works } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <p className="footer-line">
          <em>Theophilus</em> cuts cloth.
          <br />
          <em>Theophilus</em> tells stories.
          <span className="footer-sub">
            Offcuts and leftovers, pieced into <em>portraits</em>.
          </span>
        </p>
        <div className="footer-cols">
          <div>
            <p className="label">Works</p>
            <ul>
              {works.map((w) => (
                <li key={w.slug}>
                  <Link href={`/works/${w.slug}`}>{w.title} {w.subtitle}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="label">Explore</p>
            <ul>
              <li><Link href="/works">All works</Link></li>
              <li><Link href="/journal">Journal</Link></li>
              <li><Link href="/about">About</Link></li>
            </ul>
          </div>
          <div>
            <p className="label">Connect</p>
            <ul>
              <li><Link href="/contact">Contact</Link></li>
              <li><a href={artist.instagram} target="_blank" rel="noreferrer">Instagram</a></li>
              <li><a href={artist.threads} target="_blank" rel="noreferrer">Threads</a></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p className="footer-mark" aria-hidden>
          Theophilus
        </p>
        <p className="footer-legal">
          © 2026 {artist.name}. {artist.base}.
        </p>
      </div>
    </footer>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const center = [
  { href: "/journal", label: "Journal" },
  { href: "/about", label: "About" },
  { href: "/works", label: "All" },
];

export default function Header() {
  const path = usePathname();
  const active = (href: string) => path === href || path.startsWith(href + "/");

  return (
    <header className="site-header">
      <Link href="/" className="brand" aria-label="Theophilus Agwunwa — home">
        <span className="brand-dot" aria-hidden />
        Theophilus
      </Link>
      <nav className="nav-center" aria-label="Primary">
        {center.map((l, i) => (
          <span key={l.href}>
            <Link href={l.href} className={active(l.href) ? "is-active" : undefined}>
              {l.label}
            </Link>
            {i < center.length - 1 && <span className="sep">·</span>}
          </span>
        ))}
      </nav>
      <Link href="/contact" className={`nav-cta ${active("/contact") ? "is-active" : ""}`}>
        Contact <span aria-hidden>↗</span>
      </Link>
    </header>
  );
}

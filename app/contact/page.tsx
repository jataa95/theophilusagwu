import type { Metadata } from "next";
import Figure from "@/components/Figure";
import { artist, images } from "@/lib/content";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <section className="page contact">
      <div className="contact-layout">
        <div>
          <h1 className="page-title">
            Let&rsquo;s <em>talk.</em>
          </h1>
          <p className="page-lede">
            For acquisitions, commissions, exhibitions and press, get in touch with the studio of {artist.name}.
          </p>
          <a href={artist.instagram} target="_blank" rel="noreferrer" className="contact-big">
            @{artist.handle} ↗
          </a>
          <div className="contact-cols">
            <div>
              <p className="label">Follow</p>
              <ul>
                <li><a href={artist.instagram} target="_blank" rel="noreferrer">Instagram</a></li>
                <li><a href={artist.threads} target="_blank" rel="noreferrer">Threads</a></li>
              </ul>
            </div>
            <div>
              <p className="label">Studio</p>
              <p>{artist.base}</p>
            </div>
          </div>
        </div>
        <Figure img={images.blueFace} caption="Blue Headwrap, detail" sizes="(max-width: 800px) 100vw, 40vw" preload />
      </div>
    </section>
  );
}

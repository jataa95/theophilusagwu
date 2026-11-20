import Image from "next/image";
import type { Img } from "@/lib/content";

export default function Figure({
  img,
  caption,
  sizes = "(max-width: 800px) 100vw, 50vw",
  preload = false,
  className = "",
}: {
  img: Img;
  caption?: string;
  sizes?: string;
  preload?: boolean;
  className?: string;
}) {
  return (
    <figure className={`fig ${className}`}>
      <div className="fig-frame">
        <Image src={img.src} alt={img.alt} width={img.w} height={img.h} sizes={sizes} preload={preload} />
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

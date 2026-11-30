"use client";

import Image from "next/image";
import { useState } from "react";

export default function ProductGallery({ images, name }) {
  const [active, setActive] = useState(0);
  return (
    <div className="gallery">
      <div className="gallery-main">
        <Image src={images[active]} alt={`${name}, view ${active + 1}`} fill sizes="(max-width: 900px) 100vw, 55vw" priority />
      </div>
      {images.length > 1 && (
        <div className="gallery-thumbs">
          {images.map((src, n) => (
            <button key={src} className={n === active ? "is-active" : ""} onClick={() => setActive(n)} aria-label={`Show image ${n + 1}`}>
              <Image src={src} alt="" fill sizes="120px" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

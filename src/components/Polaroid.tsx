import { useState } from "react";
import { asset } from "../lib/asset";

// Shows the image if the file exists; otherwise a striped placeholder.
export function Img({ src, alt, className }: { src: string | null; alt: string; className?: string }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) {
    return (
      <div className={`photo-empty ${className ?? ""}`} aria-hidden="true">
        <span>+ add photo</span>
      </div>
    );
  }
  return <img className={className} src={asset(src)} alt={alt} draggable={false} loading="lazy" onError={() => setFailed(true)} />;
}

type Props = { src: string | null; caption: string; className?: string };

export function Polaroid({ src, caption, className = "" }: Props) {
  return (
    <figure className={`polaroid ${className}`}>
      <Img src={src} alt={caption} />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

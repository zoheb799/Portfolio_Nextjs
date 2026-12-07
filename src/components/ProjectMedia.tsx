"use client";

import Image from "next/image";
import { useState } from "react";

type ProjectMediaProps = {
  src: string;
  title: string;
  category: string;
  className: string;
  sizes: string;
  priority?: boolean;
};

export default function ProjectMedia({
  src,
  title,
  category,
  className,
  sizes,
  priority = false,
}: ProjectMediaProps) {
  const [unavailable, setUnavailable] = useState(false);

  return (
    <div className={`project-media ${className}`}>
      <div className="project-media-fallback" aria-hidden="true">
        <span>{category}</span>
        <strong>{title}</strong>
      </div>
      {!unavailable && (
        <Image
          src={src}
          alt={`${title} project preview`}
          fill
          sizes={sizes}
          priority={priority}
          className="project-media-image"
          onError={() => setUnavailable(true)}
        />
      )}
    </div>
  );
}
"use client";

import { useState } from "react";
import type { SiteImage as SiteImageType } from "@/data/types";
import { SiteImage } from "@/components/ui/site-image";
import { cn } from "@/lib/utils";

export function ProductGallery({ images, name }: { images: SiteImageType[]; name: string }) {
  const [active, setActive] = useState(0);
  const current = images[active] ?? images[0];

  return (
    <div className="flex flex-col gap-4">
      <SiteImage image={current} priority sizes="(min-width: 1024px) 50vw, 100vw" />
      {images.length > 1 && (
        <div className="grid grid-cols-4 gap-3" role="group" aria-label={`${name} images`}>
          {images.map((image, i) => (
            <button
              key={image.alt + i}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Show image ${i + 1}: ${image.alt}`}
              aria-pressed={i === active}
              className={cn(
                "rounded-2xl ring-offset-2 ring-offset-ivory transition",
                i === active ? "ring-2 ring-clay" : "opacity-80 hover:opacity-100",
              )}
            >
              <SiteImage image={{ ...image, format: "square" }} compact sizes="120px" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

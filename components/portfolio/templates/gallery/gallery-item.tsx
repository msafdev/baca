import { memo } from "react";

import Image from "next/image";

import type { GalleryEntry } from "@/types/cv";

type GalleryItemProps = {
  item: GalleryEntry;
  index: number;
};

function GalleryItemComponent({ item, index }: GalleryItemProps) {
  const primaryImage = Array.isArray(item.images) ? item.images[0] : null;

  if (!primaryImage?.src) return null;

  const frameNumber = String(index + 1).padStart(2, "0");

  return (
    <figure className="flex flex-col items-start gap-2">
      <div className="flex h-40 w-full items-end justify-start overflow-hidden">
        <div className="relative h-[90%] w-[80%]">
          <Image
            src={primaryImage.src}
            alt={primaryImage.alt ?? item.title}
            fill
            sizes="(min-width: 1280px) 200px, (min-width: 1024px) 160px, 30vw"
            className="object-contain object-bottom-left"
          />
        </div>
      </div>

      <figcaption className="text-muted-foreground font-mono text-xs">
        {frameNumber}.{" "}
        <span className="text-foreground text-xs font-normal">
          {item.title}
        </span>
      </figcaption>
    </figure>
  );
}

export const GalleryItem = memo(GalleryItemComponent);

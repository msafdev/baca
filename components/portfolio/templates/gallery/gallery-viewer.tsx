"use client";

import { AnimatePresence, motion } from "motion/react";

import { PiArrowLeftBold } from "react-icons/pi";

import * as React from "react";

import Image from "next/image";

import { Button } from "@/components/ui/button";

import type { GalleryEntry } from "@/types/cv";

import { GalleryItem } from "./gallery-item";

type GalleryViewerProps = {
  items: GalleryEntry[];
};

export function GalleryViewer({ items }: GalleryViewerProps) {
  const [activeIndex, setActiveIndex] = React.useState<number | null>(null);

  const close = React.useCallback(() => setActiveIndex(null), []);

  const showNext = React.useCallback(() => {
    setActiveIndex((current) => {
      if (current === null) return null;
      return (current + 1) % items.length;
    });
  }, [items.length]);

  const showPrevious = React.useCallback(() => {
    setActiveIndex((current) => {
      if (current === null) return null;
      return (current - 1 + items.length) % items.length;
    });
  }, [items.length]);

  const activeItem =
    activeIndex !== null && activeIndex >= 0 && activeIndex < items.length
      ? items[activeIndex]
      : null;

  React.useEffect(() => {
    if (typeof document === "undefined") return;

    const body = document.body;
    const previous = body.getAttribute("data-gallery-view");

    if (activeItem) {
      body.setAttribute("data-gallery-view", "detail");
    } else if (previous === "detail") {
      body.removeAttribute("data-gallery-view");
    }

    return () => {
      const current = body.getAttribute("data-gallery-view");
      if (current === "detail") {
        if (previous) {
          body.setAttribute("data-gallery-view", previous);
        } else {
          body.removeAttribute("data-gallery-view");
        }
      }
    };
  }, [activeItem]);

  return (
    <AnimatePresence mode="wait" initial={false}>
      {activeItem ? (
        <motion.div
          key="detail"
          initial={{ opacity: 0, filter: "blur(4px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          exit={{ opacity: 0, filter: "blur(4px)" }}
          transition={{ duration: 0.35, ease: "easeInOut" }}
          className="flex h-full min-h-svh flex-col justify-between px-6 py-6 md:px-16 md:py-10"
        >
          <header className="flex items-center justify-between text-xs md:text-sm">
            <Button onClick={close} size="sm" variant="ghost">
              Close
            </Button>

            <div className="flex items-center gap-2">
              <Button
                onClick={showPrevious}
                size="icon"
                variant="ghost"
                aria-label="Previous image"
              >
                <PiArrowLeftBold size={14} />
              </Button>
              <Button
                onClick={showNext}
                size="icon"
                variant="ghost"
                aria-label="Next image"
              >
                <PiArrowLeftBold size={16} className="rotate-180" />
              </Button>
            </div>
          </header>

          <div className="flex flex-1 items-center justify-center py-8 md:py-10">
            {Array.isArray(activeItem.images) && activeItem.images[0]?.src && (
              <motion.div
                key={activeItem.images[0].src}
                initial={{ opacity: 0, filter: "blur(2px)" }}
                animate={{ opacity: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, filter: "blur(2px)" }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="relative h-[90%] max-h-80 min-h-64 w-[80%] max-w-xl md:max-h-[480px] lg:max-w-2xl"
              >
                <Image
                  src={activeItem.images[0].src}
                  alt={
                    activeItem.images[0].alt ??
                    activeItem.title ??
                    "Gallery image"
                  }
                  fill
                  sizes="(min-width: 1280px) 80vw, (min-width: 1024px) 50vw, 80vw"
                  className="object-contain object-center"
                />
              </motion.div>
            )}
          </div>

          <footer className="space-y-1">
            <h3 className="text-foreground text-base font-medium">
              {activeItem.title}
            </h3>
            {activeItem.subtitle && (
              <p className="text-muted-foreground text-sm">
                {activeItem.subtitle}
              </p>
            )}
          </footer>
        </motion.div>
      ) : (
        <motion.div
          key="grid"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="grid grid-cols-2 gap-6 p-8 sm:grid-cols-3 md:grid-cols-2 md:gap-8 md:py-10 md:pr-6 md:pl-8 lg:grid-cols-3 lg:gap-10 lg:py-20 lg:pr-10 lg:pl-16 xl:grid-cols-4"
        >
          {items.map((item, index) => (
            <button
              key={`${item.title}-${index}`}
              type="button"
              onClick={() => setActiveIndex(index)}
              className="[&_figcaption]:decoration-foreground cursor-pointer text-left focus:ring-0 focus:outline-none [&_figcaption]:decoration-dashed [&_figcaption]:underline-offset-4 focus:[&_figcaption]:underline"
            >
              <GalleryItem item={item} index={index} />
            </button>
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

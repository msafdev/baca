"use client";

import type { FormikProps } from "formik";
import { motion } from "motion/react";

import { PiCaretDownBold, PiCaretUpBold, PiTrashDuotone } from "react-icons/pi";

import { type ReactNode, useState } from "react";

import { Button } from "@/components/ui/button";

import { COLLAPSE_TRANSITION } from "@/components/dashboard/collapsible";
import {
  CollectionField,
  TextField,
} from "@/components/dashboard/forms/fields";
import { ImagesField } from "@/components/input/images-field";

import type { GalleryFormValues, SectionInitialValuesMap } from "@/lib/schema";
import { cn } from "@/lib/utils";

type GalleryFormik = FormikProps<SectionInitialValuesMap["gallery"]>;

const GALLERY_COLLAPSE_VARIANTS = {
  expanded: {
    opacity: 1,
    height: "auto",
    filter: "blur(0px)",
    overflow: "hidden",
  },
  collapsed: {
    opacity: 0,
    height: 0,
    filter: "blur(1px)",
    overflow: "hidden",
  },
} as const;

export function renderGallerySection(formik: GalleryFormik): ReactNode {
  return (
    <div className="w-full space-y-6">
      <section className="w-full space-y-6">
        <div className="header">
          <h2>Gallery</h2>
          <p className="text-muted-foreground mt-0.5 text-sm font-normal">
            Curate visual highlights to feature in the gallery layout.
          </p>
        </div>
        <CollectionField
          formik={formik}
          name="gallery"
          emptyEntryKey="gallery"
          entryTitle="Gallery item"
          addButtonLabel="Add gallery item"
          renderEntryAction={(entryIndex, removeEntry) => (
            <GalleryEntry
              entryIndex={entryIndex}
              formik={formik}
              removeEntry={removeEntry}
            />
          )}
        />
      </section>
    </div>
  );
}

type GalleryEntryProps = {
  entryIndex: number;
  formik: GalleryFormik;
  removeEntry: () => void;
};

function GalleryEntry({
  entryIndex,
  formik,
  removeEntry,
}: GalleryEntryProps): ReactNode {
  const [isCollapsed, setIsCollapsed] = useState(true);
  const values = formik.values as GalleryFormValues;
  const images = values.gallery?.[entryIndex]?.images ?? [];

  return (
    <section className="w-full">
      <div
        className={cn(
          "header flex items-center justify-between gap-3",
          entryIndex !== 0 && "border-t-0",
        )}
      >
        <h3 className="flex items-center gap-2">
          <span className="text-muted-foreground font-mono text-sm font-normal">{`${
            entryIndex + 1
          }. `}</span>
          <span>Gallery item</span>
        </h3>
        <div className="flex items-center gap-2">
          <Button
            type="button"
            size="icon"
            variant="ghost"
            aria-label={
              isCollapsed ? "Expand gallery item" : "Collapse gallery item"
            }
            onClick={() => setIsCollapsed((previous) => !previous)}
          >
            {isCollapsed ? <PiCaretDownBold /> : <PiCaretUpBold />}
          </Button>
          <Button
            type="button"
            size="icon"
            variant="ghost"
            onClick={removeEntry}
          >
            <PiTrashDuotone />
          </Button>
        </div>
      </div>

      <motion.div
        className="overflow-hidden"
        initial={false}
        animate={isCollapsed ? "collapsed" : "expanded"}
        variants={GALLERY_COLLAPSE_VARIANTS}
        transition={COLLAPSE_TRANSITION}
        style={{ pointerEvents: isCollapsed ? "none" : "auto" }}
      >
        <div className="flex flex-col gap-4 py-4">
          <TextField
            formik={formik}
            label="Title"
            name={`gallery.${entryIndex}.title`}
            placeholder="Gallery item title"
          />
          <TextField
            formik={formik}
            label="URL"
            name={`gallery.${entryIndex}.url`}
            placeholder="link-to-work.com"
            as="url"
          />
          <TextField
            formik={formik}
            label="Subtitle"
            name={`gallery.${entryIndex}.subtitle`}
            description="Optional context about this item."
            placeholder="Additional context"
            as="textarea"
          />
          <ImagesField
            formik={formik}
            fieldArrayName={`gallery.${entryIndex}.images`}
            images={images}
            altPrefix={`gallery-${entryIndex + 1}`}
            maxItems={1}
          />
        </div>
      </motion.div>
    </section>
  );
}

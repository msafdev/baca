"use client";

import type { FormikProps } from "formik";

import { type ReactNode } from "react";

import { Label } from "@/components/ui/label";

import { DASHBOARD_SECTIONS } from "@/lib/config";
import {
  PORTFOLIO_TEMPLATE_METADATA,
  PORTFOLIO_TEMPLATE_OPTIONS,
} from "@/lib/portfolio/templates-metadata";
import type { SectionInitialValuesMap } from "@/lib/schema";
import { cn } from "@/lib/utils";
import { DEFAULT_PORTFOLIO_TEMPLATE_ID } from "@/types/portfolio-template";

type LayoutFormik = FormikProps<SectionInitialValuesMap["layout"]>;

const SECTION_LABEL_BY_KEY = DASHBOARD_SECTIONS.reduce<Record<string, string>>(
  (accumulator, section) => {
    accumulator[section.key] = section.label;
    return accumulator;
  },
  {},
);

export function renderLayoutSection(formik: LayoutFormik): ReactNode {
  const templateValue = formik.values.template ?? DEFAULT_PORTFOLIO_TEMPLATE_ID;

  return (
    <div className="w-full">
      <section className="mb-6 w-full space-y-6">
        <div className="header">
          <h2>Layout</h2>
          <p className="text-muted-foreground mt-0.5 font-sans text-sm font-normal">
            Choose how your public profile and content are presented.
          </p>
        </div>

        <div className="space-y-8">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="layout-template" className="font-medium">
                Active layout
              </Label>
              <p className="text-muted-foreground text-xs">
                Switch between available layouts at any time. Your content is
                shared across layouts.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {PORTFOLIO_TEMPLATE_OPTIONS.map((option) => {
              const metadata = PORTFOLIO_TEMPLATE_METADATA[option.id];
              const isActive = option.id === templateValue;
              const sectionLabels = metadata.cvSections.map(
                (key) => SECTION_LABEL_BY_KEY[key] ?? key,
              );

              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => formik.setFieldValue("template", option.id)}
                  aria-pressed={isActive}
                  aria-label={`Use ${option.label} layout`}
                  className={cn(
                    "group flex w-full cursor-pointer items-start gap-2 border-l-2 px-3 text-left text-sm transition-colors",
                    "focus-visible:ring-ring/50 border-dashed focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none",
                    isActive
                      ? "border-primary text-foreground"
                      : "text-secondary-foreground hover:border-border hover:text-foreground border-transparent",
                  )}
                >
                  <div className="w-full">
                    <span
                      className={cn(
                        "mb-2 font-medium tracking-tight",
                        isActive && "font-semibold",
                      )}
                    >
                      {option.label}
                    </span>

                    <p className="text-muted-foreground mb-3 text-xs">
                      {metadata.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-1.5">
                      {sectionLabels.map((label) => (
                        <span
                          key={label}
                          className="bg-accent text-accent-foreground rounded border-[0.5px] px-1.5 py-px text-[10px]"
                        >
                          {label}
                        </span>
                      ))}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

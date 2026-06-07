import type { DashboardState } from "@/lib/config";
import type { PortfolioTemplateId } from "@/types/portfolio-template";

export type PortfolioTemplateMetadata = {
  id: PortfolioTemplateId;
  label: string;
  description: string;
  cvSections: DashboardState[];
};

export const PORTFOLIO_TEMPLATE_METADATA: Record<
  PortfolioTemplateId,
  Omit<PortfolioTemplateMetadata, "id">
> = {
  read: {
    label: "Read",
    description: "Clean timeline layout for structured multi-section profiles.",
    cvSections: [
      "profile",
      "work",
      "writing",
      "speaking",
      "projects",
      "education",
      "contact",
    ],
  },
  tree: {
    label: "Tree",
    description: "Compact links based layout for quick navigation.",
    cvSections: [
      "profile",
      "work",
      "writing",
      "speaking",
      "projects",
      "education",
      "contact",
    ],
  },
  mono: {
    label: "Mono",
    description: "Card-driven grid layout with a strong visual hierarchy.",
    cvSections: [
      "profile",
      "work",
      "writing",
      "speaking",
      "projects",
      "education",
      "contact",
    ],
  },
  gallery: {
    label: "Gallery",
    description:
      "Minimal profile alongside a visual grid of curated highlights.",
    cvSections: ["profile", "contact", "gallery"],
  },
};

export const PORTFOLIO_TEMPLATE_OPTIONS: PortfolioTemplateMetadata[] =
  Object.entries(PORTFOLIO_TEMPLATE_METADATA).map(
    ([id, metadata]) =>
      ({
        id: id as PortfolioTemplateId,
        ...metadata,
      }) satisfies PortfolioTemplateMetadata,
  );

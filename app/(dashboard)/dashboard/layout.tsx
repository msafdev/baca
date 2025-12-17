import type { ReactNode } from "react";

import type { Metadata } from "next";
import { cookies } from "next/headers";

import { Menubar } from "@/components/dashboard/menubar";
import { buildDashboardNavItems } from "@/components/dashboard/nav-utils";
import { Sidebar } from "@/components/dashboard/sidebar";

import {
  DASHBOARD_BASE_PATH,
  DASHBOARD_SECTIONS,
  type DashboardSection,
} from "@/lib/config";
import { decodeJwtPayload, isTokenExpired } from "@/lib/auth/token";
import { fetchPortfolioByAccountId } from "@/lib/supabase/portfolio";
import { SITE_NAME } from "@/lib/site";
import { PORTFOLIO_TEMPLATE_METADATA } from "@/lib/portfolio/templates-metadata";
import {
  DEFAULT_PORTFOLIO_TEMPLATE_ID,
  type PortfolioTemplateId,
} from "@/types/portfolio-template";

export const metadata: Metadata = {
  title: {
    default: "Dashboard",
    template: `%s | ${SITE_NAME}`,
  },
  openGraph: {
    type: "website",
  },
};

async function resolveTemplateId(): Promise<PortfolioTemplateId> {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get("sb-access-token")?.value ?? "";

  if (!accessToken) {
    return DEFAULT_PORTFOLIO_TEMPLATE_ID;
  }

  const payload = decodeJwtPayload(accessToken);

  if (!payload?.sub || typeof payload.sub !== "string") {
    return DEFAULT_PORTFOLIO_TEMPLATE_ID;
  }

  if (isTokenExpired(payload)) {
    return DEFAULT_PORTFOLIO_TEMPLATE_ID;
  }

  try {
    const portfolio = await fetchPortfolioByAccountId(payload.sub, {
      requirePublic: false,
    });

    if (!portfolio) {
      return DEFAULT_PORTFOLIO_TEMPLATE_ID;
    }

    return portfolio.settings.template;
  } catch {
    return DEFAULT_PORTFOLIO_TEMPLATE_ID;
  }
}

function filterSectionsForTemplate(
  sections: DashboardSection[],
  templateId: PortfolioTemplateId,
): DashboardSection[] {
  const templateMetadata =
    PORTFOLIO_TEMPLATE_METADATA[templateId] ??
    PORTFOLIO_TEMPLATE_METADATA[DEFAULT_PORTFOLIO_TEMPLATE_ID];
  const allowedCvKeys = templateMetadata.cvSections;

  return sections.filter((section) => {
    if (section.segment === "account") {
      return true;
    }

    return allowedCvKeys.includes(section.key);
  });
}

export default async function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  const templateId = await resolveTemplateId();

  const visibleSections = filterSectionsForTemplate(
    DASHBOARD_SECTIONS,
    templateId,
  );

  const navItems = buildDashboardNavItems(visibleSections, DASHBOARD_BASE_PATH);

  return (
    <div className="bg-background text-foreground flex min-h-svh">
      <Sidebar navItems={navItems} />
      <div className="relative flex-1 overflow-y-auto">
        <Menubar items={navItems} />
        {children}
      </div>
    </div>
  );
}

import { GalleryMenu } from "@/components/menu";

import type { PortfolioTemplateProps } from "../types";
import { GalleryViewer } from "./gallery";
import {
  getProfileBasics,
  hasPortfolioEntries,
  normalizeContactEntries,
  normalizeExternalUrl,
} from "./helpers";

export function GalleryTemplate({
  portfolio,
  menuSessionState,
}: PortfolioTemplateProps) {
  const {
    location: profileLocation,
    avatarSrc: profileAvatarSrc,
    avatarAlt: profileAvatarAlt,
    initials: profileInitials,
    summary,
  } = getProfileBasics(portfolio.profile);

  const contactEntries = normalizeContactEntries(portfolio.contact);
  const websiteUrl = normalizeExternalUrl(portfolio.profile.website?.url);

  const hasGalleryEntries = hasPortfolioEntries(portfolio.gallery);

  return (
    <main className="template-mono-font bg-background text-foreground min-h-svh w-full font-light md:h-svh md:overflow-hidden">
      <div className="mx-auto w-full md:h-full md:overflow-hidden">
        <div className="flex flex-col-reverse md:h-full md:flex-row md:overflow-hidden">
          <div className="no-scrollbar flex-1 md:h-full md:overflow-y-auto">
            {hasGalleryEntries && <GalleryViewer items={portfolio.gallery} />}
          </div>

          {menuSessionState && (
            <GalleryMenu
              sessionState={menuSessionState}
              className="gallery-menu--mobile md:h-full"
              profile={{
                name: portfolio.profile.name,
                title: portfolio.profile.title,
                location: profileLocation,
                avatarSrc: profileAvatarSrc,
                avatarAlt: profileAvatarAlt,
                initials: profileInitials,
              }}
              summary={summary}
              contactEntries={contactEntries}
              websiteLabel={portfolio.profile.website?.label}
              websiteUrl={websiteUrl}
            />
          )}
        </div>
      </div>
    </main>
  );
}

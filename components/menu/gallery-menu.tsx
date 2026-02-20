"use client";

import { PiArrowBendDownLeftBold, PiRssDuotone } from "react-icons/pi";

import { useMemo } from "react";

import Link from "next/link";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";

import type { MenuSessionState } from "@/components/menu/controller";
import { useMenuController } from "@/components/menu/controller";
import {
  formatIntToRoman,
  normalizeExternalUrl,
} from "@/components/portfolio/templates/helpers";

import { cn } from "@/lib/utils";
import type { ContactEntry } from "@/types/cv";

type GalleryProfile = {
  name: string;
  title?: string | null;
  location?: string | null;
  avatarSrc?: string;
  avatarAlt?: string;
  initials?: string;
};

type MenuProps = {
  className?: string;
  sessionState: MenuSessionState;
  profile: GalleryProfile;
  summary?: string | null;
  contactEntries: ContactEntry[];
  websiteLabel?: string | null;
  websiteUrl?: string;
};

export function GalleryMenu({
  className,
  sessionState,
  profile,
  summary,
  contactEntries,
  websiteLabel,
  websiteUrl,
}: MenuProps) {
  const { menuItems, handleMenuItemClick } = useMenuController(sessionState);

  const [homeItem, otherItems] = useMemo(() => {
    if (menuItems.length === 0) return [null, []] as const;
    return [menuItems[0], menuItems.slice(1)] as const;
  }, [menuItems]);

  const hasSummary = Boolean(summary && summary.trim().length > 0);
  const hasContact = contactEntries.length > 0;
  const hasWebsite = Boolean(websiteUrl && websiteLabel);

  const fallbackInitials = useMemo(() => {
    if (profile.initials && profile.initials.trim().length > 0) {
      return profile.initials;
    }

    return (
      profile.name
        .split(/\s+/)
        .filter(Boolean)
        .map((part) => part[0]?.toUpperCase() ?? "")
        .join("")
        .slice(0, 2) || "??"
    );
  }, [profile.initials, profile.name]);

  return (
    <aside
      className={cn(
        "text-foreground/80 text-sm md:max-w-xs",
        "px-6 py-6 pb-0 md:px-8 md:py-12",
        "border-secondary md:border-l",
        "flex flex-col justify-between",
        "no-scrollbar max-h-svh overflow-y-auto",
        className,
      )}
    >
      <div className="mb-auto space-y-6 pt-2">
        {homeItem && (
          <Button
            variant="ghost"
            size="icon"
            onClick={() => handleMenuItemClick(homeItem)}
          >
            <PiArrowBendDownLeftBold size={16} />
          </Button>
        )}

        <div className="space-y-6 md:space-y-8">
          <div className="space-y-4">
            {(profile.avatarSrc || profile.initials) && (
              <Avatar className="size-10 rounded-none">
                <AvatarImage
                  src={profile.avatarSrc}
                  alt={profile.avatarAlt ?? profile.name}
                  className="object-cover"
                />
                <AvatarFallback>
                  {profile.initials ?? fallbackInitials}
                </AvatarFallback>
              </Avatar>
            )}

            <div className="space-y-0.5">
              <p className="text-foreground text-sm font-medium">
                {profile.name}
              </p>
              {profile.title && (
                <p className="text-muted-foreground text-xs">{profile.title}</p>
              )}
              {profile.location && (
                <p className="text-muted-foreground text-xs">
                  {profile.location}
                </p>
              )}
            </div>

            {hasWebsite && websiteUrl && websiteLabel && (
              <Button
                asChild
                variant="secondary"
                size="sm"
                className="text-foreground/50 hover:text-foreground flex w-fit items-center gap-2 text-sm transition"
              >
                <Link
                  href={websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <PiRssDuotone size={12} />
                  <span className="leading-0">{websiteLabel}</span>
                </Link>
              </Button>
            )}
          </div>

          {hasSummary && (
            <div className="space-y-2">
              <p className="text-muted-foreground font-mono text-xs font-medium">
                About
              </p>
              <p className="text-foreground text-sm wrap-break-word">
                {summary}
              </p>
            </div>
          )}

          {hasContact && (
            <div className="space-y-2">
              <p className="text-muted-foreground font-mono text-xs font-medium">
                Contact
              </p>
              <div className="flex flex-col gap-1 text-sm">
                {contactEntries.map((entry, index) => {
                  const href = normalizeExternalUrl(entry.url ?? entry.value);
                  const label = entry.label ?? entry.value;
                  const key = `${entry.value}-${label}`;

                  return href ? (
                    <Link
                      key={key}
                      href={href}
                      className="text-foreground/60 hover:text-foreground [&_p]:decoration-foreground grid w-fit cursor-pointer grid-cols-[32px_1fr] text-left text-xs transition focus:ring-0 focus:outline-none [&_p]:decoration-dashed [&_p]:underline-offset-4 focus:[&_p]:underline"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span className="font-heading mr-2 uppercase italic">
                        {formatIntToRoman(index + 1)}.
                      </span>
                      <p className="text-foreground mono-link font-medium">
                        {label}
                      </p>
                    </Link>
                  ) : (
                    <span
                      key={key}
                      className="text-foreground/60 text-xs font-normal"
                    >
                      {label}
                    </span>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="mt-8 space-y-4 text-sm md:space-y-6">
        <Logo className="text-base md:text-lg" />

        {otherItems.length > 0 && (
          <div className="flex flex-col gap-2">
            {otherItems.map((item) => (
              <Button
                key={item.key}
                variant="link"
                size="sm"
                onClick={() => handleMenuItemClick(item)}
                className="group [&_p]:decoration-foreground h-fit w-fit px-0 text-left text-xs hover:no-underline focus:ring-0 focus:outline-none [&_p]:decoration-dashed [&_p]:underline-offset-4 focus:[&_p]:underline focus-visible:ring-0"
                disabled={item.disabled}
              >
                <span className="text-muted-foreground mr-3 text-[9px] font-medium">
                  └
                </span>
                <p className="group-hover:underline">{item.label}</p>
              </Button>
            ))}
          </div>
        )}

        <p className="text-foreground/40 text-xs">
          Inspired by{" "}
          <Link
            href="https://lltg.co"
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground decoration-foreground text-left focus:ring-0 focus:outline-none decoration-dashed underline-offset-4 focus:underline"
          >
            LLTG.co
          </Link>
          <br />© {new Date().getFullYear()} Linked.
        </p>
      </div>
    </aside>
  );
}

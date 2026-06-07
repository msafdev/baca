import { PiRssDuotone } from "react-icons/pi";

import type { ReactNode } from "react";

import Image from "next/image";
import Link from "next/link";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

import { MonoMenu } from "@/components/menu";

import { formatYear } from "@/lib/date";
import { cn } from "@/lib/utils";

import type { PortfolioTemplateProps } from "../types";
import {
  formatIntToRoman,
  getProfileBasics,
  hasPortfolioEntries,
  normalizeContactEntries,
  normalizeExternalUrl,
} from "./helpers";

type SectionProps = {
  title: string;
  children: ReactNode;
};

const Section = ({ title, children }: SectionProps) => (
  <section className="text-muted-foreground space-y-4 text-sm lg:text-base">
    <h2 className="font-medium">{title}</h2>
    {children}
  </section>
);

export function MonoTemplate({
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
  const hasContact = contactEntries.length > 0;
  const hasSummary = summary.length > 0;
  const hasWork = hasPortfolioEntries(portfolio.work);
  const hasWriting = hasPortfolioEntries(portfolio.writing);
  const hasSpeaking = hasPortfolioEntries(portfolio.speaking);
  const hasProjects = hasPortfolioEntries(portfolio.sideProjects);
  const hasEducation = hasPortfolioEntries(portfolio.education);

  const websiteUrl = normalizeExternalUrl(portfolio.profile.website?.url);

  return (
    <main className="template-mono-font bg-background text-foreground min-h-svh w-full font-light">
      <div className="mx-auto flex w-full max-w-lg flex-col gap-12 px-6 py-12 md:px-8 md:py-16">
        {menuSessionState && <MonoMenu sessionState={menuSessionState} />}

        <header className="space-y-4">
          <div className="space-y-6">
            <Avatar className="size-10 rounded-none">
              <AvatarImage
                src={profileAvatarSrc}
                alt={profileAvatarAlt}
                className="object-cover"
              />
              <AvatarFallback>{profileInitials}</AvatarFallback>
            </Avatar>

            <div className="flex flex-col gap-0.5">
              <h1 className="text-base font-medium lg:text-lg">
                {portfolio.profile.name}
              </h1>
              <p className="text-foreground/50 text-sm lg:text-base">
                {portfolio.profile.title}
              </p>
              {profileLocation && (
                <p className="text-foreground/50 text-sm lg:text-base">
                  {profileLocation}
                </p>
              )}
            </div>
          </div>

          {websiteUrl && portfolio.profile.website?.label && (
            <Button
              asChild
              variant="secondary"
              size="sm"
              className="text-foreground/50 hover:text-foreground flex w-fit items-center gap-2 text-sm transition lg:text-base"
            >
              <Link href={websiteUrl} target="_blank" rel="noopener noreferrer">
                <PiRssDuotone size={12} />
                <span className="leading-0">
                  {portfolio.profile.website.label}
                </span>
              </Link>
            </Button>
          )}
        </header>

        <div className="space-y-4">
          {hasSummary && (
            <Section title="About">
              <div className="grid grid-cols-[32px_1fr]">
                <span className="mt-0.5 text-[11px] font-medium lg:text-xs">
                  └
                </span>
                <p className="text-foreground text-pretty">{summary}</p>
              </div>
            </Section>
          )}

          {hasContact && (
            <div className="flex flex-col gap-1 text-sm lg:text-base">
              {contactEntries.map((entry, index) => {
                const href = normalizeExternalUrl(entry.url ?? entry.value);
                const label = entry.label ?? entry.value;
                const key = `${entry.value}-${label}`;

                return href ? (
                  <Link
                    key={key}
                    href={href}
                    className="text-foreground/60 hover:text-foreground grid w-fit cursor-pointer grid-cols-[32px_1fr] text-sm transition lg:text-base"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="font-heading mt-[1.5px] mr-2 text-xs uppercase italic lg:text-sm">
                      {formatIntToRoman(index + 1)}.
                    </span>
                    <p className="text-foreground mono-link font-medium">
                      {label}
                    </p>
                  </Link>
                ) : (
                  <span
                    key={key}
                    className="text-foreground/60 text-sm font-normal lg:text-base"
                  >
                    {label}
                  </span>
                );
              })}
            </div>
          )}
        </div>

        {hasWork && (
          <Section title="Experience">
            <div className="space-y-4">
              {portfolio.work.map((entry) => (
                <Link
                  key={`${entry.company}-${entry.role}-${entry.range.from}`}
                  href={entry.url ? entry.url : "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "grid grid-cols-[52px_1fr]",
                    entry.url && "group",
                  )}
                >
                  <span className="text-foreground/50 mt-1 text-sm lg:text-base">
                    {formatYear(entry.range.from)}
                  </span>

                  <div className="flex w-full flex-col overflow-x-hidden">
                    <div className="mb-1 flex gap-x-3 gap-y-1 not-sm:flex-col md:items-center">
                      <h3 className="text-foreground mono-link group-hover:after:border-foreground text-sm font-medium lg:text-base">
                        {entry.company}
                      </h3>
                      <span className="mt-0.5 text-[9px] font-medium not-md:hidden lg:text-[10px]">
                        └
                      </span>
                      <p className="text-foreground/50 text-sm lg:text-base">
                        {entry.location}
                      </p>
                    </div>

                    <p className="text-foreground/50 mb-3 text-sm lg:text-base">
                      {entry.role}
                    </p>
                  </div>

                  {hasPortfolioEntries(entry.images) ? (
                    <div className="relative col-span-full">
                      <div className="no-scrollbar flex flex-nowrap gap-3 overflow-x-auto pr-6 pl-13">
                        {entry.images.map((image, index) => (
                          <Image
                            src={image.src}
                            key={`${index}-${image.src}`}
                            alt={image.alt || `${entry.company}-${index + 1}`}
                            width={216}
                            height={96}
                            sizes="192px"
                            className="max-h-24 w-auto rounded object-cover"
                          />
                        ))}
                      </div>

                      <div className="from-background pointer-events-none absolute inset-y-0 right-0 w-12 bg-linear-to-l to-transparent" />
                      <div className="from-background pointer-events-none absolute inset-y-0 left-0 w-13 bg-linear-to-r to-transparent" />
                    </div>
                  ) : null}
                </Link>
              ))}
            </div>
          </Section>
        )}

        {hasProjects && (
          <Section title="Projects">
            <div className="space-y-4">
              {portfolio.sideProjects.map((entry) => (
                <Link
                  key={`${entry.title}-${entry.year}`}
                  href={entry.url ? entry.url : "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "grid grid-cols-[52px_1fr]",
                    entry.url && "group",
                  )}
                >
                  <span className="text-foreground/50 mt-1 text-sm lg:text-base">
                    {formatYear(entry.year.toString())}
                  </span>

                  <div className="flex w-full flex-col overflow-x-hidden">
                    <h3
                      className={cn(
                        "text-foreground mono-link group-hover:after:border-foreground w-fit text-sm font-medium lg:text-base",
                        entry.subtitle ? "mb-1" : "mb-3",
                      )}
                    >
                      {entry.title}
                    </h3>
                    {entry.subtitle && (
                      <p className="text-foreground/50 mb-3 text-sm lg:text-base">
                        {entry.subtitle}
                      </p>
                    )}
                  </div>

                  {hasPortfolioEntries(entry.images) ? (
                    <div className="relative col-span-full">
                      <div className="no-scrollbar flex flex-nowrap gap-3 overflow-x-auto pr-6 pl-13">
                        {entry.images.map((image, index) => (
                          <Image
                            src={image.src}
                            key={`${index}-${image.src}`}
                            alt={image.alt || `${entry.title}-${index + 1}`}
                            width={192}
                            height={80}
                            sizes="192px"
                            className="max-h-24 w-auto rounded object-cover"
                          />
                        ))}
                      </div>

                      <div className="from-background pointer-events-none absolute inset-y-0 right-0 w-12 bg-linear-to-l to-transparent" />
                      <div className="from-background pointer-events-none absolute inset-y-0 left-0 w-13 bg-linear-to-r to-transparent" />
                    </div>
                  ) : null}
                </Link>
              ))}
            </div>
          </Section>
        )}

        {hasEducation && (
          <Section title="Education">
            <div className="space-y-4">
              {portfolio.education.map((entry, index) => (
                <div
                  key={`${entry.school}-${entry.range.from}-${entry.range.to}`}
                  className="grid grid-cols-[52px_1fr]"
                >
                  <span className="font-heading mt-1 text-sm font-medium uppercase italic lg:text-base">
                    {formatIntToRoman(index + 1)}.
                  </span>

                  <div className="flex w-full flex-col overflow-x-hidden">
                    <div className="mb-1 flex flex-wrap items-center gap-3">
                      <h3 className="text-foreground text-sm font-medium text-nowrap lg:text-base">
                        {entry.school}
                      </h3>
                      <span className="text-[11px] font-medium lg:text-xs">
                        @
                      </span>
                      <p className="text-foreground/50 text-sm lg:text-base">
                        {entry.range.to
                          ? formatYear(entry.range.to)
                          : "Present"}
                      </p>
                    </div>
                    {entry.degree && (
                      <p className="text-foreground/50 text-sm lg:text-base">
                        {entry.degree}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Section>
        )}

        {hasWriting && (
          <Section title="Writing">
            <div className="space-y-4">
              {portfolio.writing.map((entry) => (
                <Link
                  key={`${entry.title}-${entry.year}`}
                  href={entry.url ? entry.url : "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "grid grid-cols-[52px_1fr]",
                    entry.url && "group",
                  )}
                >
                  <span className="text-foreground/50 mt-1 text-sm lg:text-base">
                    {formatYear(entry.year.toString())}
                  </span>

                  <div className="flex w-full flex-col overflow-x-hidden">
                    <h3
                      className={cn(
                        "text-foreground mono-link group-hover:after:border-foreground text-sm font-medium lg:text-base",
                        entry.subtitle ? "mb-1" : "mb-3",
                      )}
                    >
                      {entry.title}
                    </h3>
                    {entry.subtitle && (
                      <p className="text-foreground/50 mb-3 text-sm lg:text-base">
                        {entry.subtitle}
                      </p>
                    )}
                  </div>

                  {hasPortfolioEntries(entry.images) ? (
                    <div className="relative col-span-full">
                      <div className="no-scrollbar flex flex-nowrap gap-3 overflow-x-auto pr-6 pl-13">
                        {entry.images.map((image, index) => (
                          <Image
                            src={image.src}
                            key={`${index}-${image.src}`}
                            alt={image.alt || `${entry.title}-${index + 1}`}
                            width={192}
                            height={80}
                            sizes="192px"
                            className="max-h-24 w-auto rounded object-cover"
                          />
                        ))}
                      </div>

                      <div className="from-background pointer-events-none absolute inset-y-0 right-0 w-12 bg-linear-to-l to-transparent" />
                      <div className="from-background pointer-events-none absolute inset-y-0 left-0 w-13 bg-linear-to-r to-transparent" />
                    </div>
                  ) : null}
                </Link>
              ))}
            </div>
          </Section>
        )}

        {hasSpeaking && (
          <Section title="Speaking">
            <div className="space-y-4">
              {portfolio.speaking.map((entry) => (
                <Link
                  key={`${entry.title}-${entry.date}`}
                  href={entry.url ? entry.url : "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "grid grid-cols-[52px_1fr]",
                    entry.url && "group",
                  )}
                >
                  <span className="text-foreground/50 mt-1 text-sm lg:text-base">
                    {formatYear(entry.date.toString())}
                  </span>

                  <div className="flex w-full flex-col overflow-x-hidden">
                    <h3
                      className={cn(
                        "text-foreground mono-link group-hover:after:border-foreground text-sm font-medium lg:text-base",
                        entry.subtitle ? "mb-1" : "mb-3",
                      )}
                    >
                      {entry.title}
                    </h3>
                    {entry.subtitle && (
                      <p className="text-foreground/50 mb-3 text-sm lg:text-base">
                        {entry.subtitle}
                      </p>
                    )}
                  </div>

                  {hasPortfolioEntries(entry.images) ? (
                    <div className="relative col-span-full">
                      <div className="no-scrollbar flex flex-nowrap gap-3 overflow-x-auto pr-6 pl-13">
                        {entry.images.map((image, index) => (
                          <Image
                            src={image.src}
                            key={`${index}-${image.src}`}
                            alt={image.alt || `${entry.title}-${index + 1}`}
                            width={192}
                            height={80}
                            sizes="192px"
                            className="max-h-24 w-auto rounded object-cover"
                          />
                        ))}
                      </div>

                      <div className="from-background pointer-events-none absolute inset-y-0 right-0 w-12 bg-linear-to-l to-transparent" />
                      <div className="from-background pointer-events-none absolute inset-y-0 left-0 w-13 bg-linear-to-r to-transparent" />
                    </div>
                  ) : null}
                </Link>
              ))}
            </div>
          </Section>
        )}
      </div>
    </main>
  );
}

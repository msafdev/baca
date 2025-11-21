import { PiArrowUpRightBold, PiRssDuotone } from "react-icons/pi";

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
  normalizeContactEntries,
  normalizeExternalUrl,
} from "./helpers";

type SectionProps = {
  title: string;
  children: ReactNode;
};

const Section = ({ title, children }: SectionProps) => (
  <section className="text-muted-foreground space-y-4 text-sm">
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
  const hasWork = Array.isArray(portfolio.work) && portfolio.work.length > 0;
  const hasWriting =
    Array.isArray(portfolio.writing) && portfolio.writing.length > 0;
  const hasSpeaking =
    Array.isArray(portfolio.speaking) && portfolio.speaking.length > 0;
  const hasProjects =
    Array.isArray(portfolio.sideProjects) && portfolio.sideProjects.length > 0;
  const hasEducation =
    Array.isArray(portfolio.education) && portfolio.education.length > 0;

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

            <div className="space-y-0.5">
              <h1 className="text-base font-medium">
                {portfolio.profile.name}
              </h1>
              <p className="text-foreground/50 text-sm">
                {portfolio.profile.title}
              </p>
              {profileLocation && (
                <p className="text-foreground/50 text-sm">{profileLocation}</p>
              )}
            </div>
          </div>

          {websiteUrl && portfolio.profile.website?.label && (
            <Button
              asChild
              variant="secondary"
              size="sm"
              className="text-foreground/50 hover:text-foreground flex w-fit items-center gap-2 text-sm transition"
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

        <div className="space-y-6">
          {hasSummary && (
            <Section title="About">
              <div className="grid grid-cols-[32px_1fr]">
                <span className="mt-0.5 text-[11px] font-medium">└</span>
                <p className="text-foreground text-pretty">{summary}</p>
              </div>
            </Section>
          )}

          {hasContact && (
            <div className="flex flex-col gap-1 text-sm">
              {contactEntries.map((entry, index) => {
                const href = normalizeExternalUrl(entry.url ?? entry.value);
                const label = entry.label ?? entry.value;
                const key = `${entry.value}-${label}`;

                return href ? (
                  <Link
                    key={key}
                    href={href}
                    className="text-foreground/60 hover:text-foreground grid cursor-pointer grid-cols-[32px_1fr] text-xs transition"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="font-heading mr-2 uppercase italic">
                      {formatIntToRoman(index + 1)}.
                    </span>
                    <p className="text-foreground font-medium">{label}</p>
                  </Link>
                ) : (
                  <span
                    key={key}
                    className="text-foreground/60 text-sm font-normal"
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
            <ul className="space-y-4">
              {portfolio.work.map((entry) => (
                <li
                  key={`${entry.company}-${entry.role}-${entry.range.from}`}
                  className="grid grid-cols-[52px_1fr]"
                >
                  <span className="text-foreground/50 text-xs">
                    {formatYear(entry.range.from)}
                  </span>

                  <div className="flex w-full flex-col overflow-x-hidden">
                    <div className="mb-1 flex items-center gap-3">
                      <h3 className="text-foreground border-foreground border-b border-dashed text-xs font-medium underline-offset-1">
                        {entry.company}
                      </h3>
                      <span className="mt-0.5 text-[9px] font-medium">└</span>
                      <p className="text-foreground/50 text-xs">
                        {entry.location}
                      </p>
                    </div>

                    <p className="text-foreground/50 mb-3 text-xs">
                      {entry.role}
                    </p>
                  </div>

                  {Array.isArray(entry.images) && entry.images.length > 0 ? (
                    <div className="relative col-span-full">
                      <div className="no-scrollbar flex flex-nowrap gap-2 overflow-x-auto pr-6 pl-[52px]">
                        {entry.images.map((image, index) => (
                          <div
                            key={`${index}-${image.src}`}
                            className="bg-muted relative aspect-video min-w-40 overflow-hidden rounded"
                          >
                            <Image
                              src={image.src}
                              alt={image.alt || `${entry.company} ${index + 1}`}
                              fill
                              sizes="320px"
                              className="object-cover"
                            />
                          </div>
                        ))}
                      </div>

                      <div className="from-background pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l to-transparent" />
                      <div className="from-background pointer-events-none absolute inset-y-0 left-0 w-[52px] bg-gradient-to-r to-transparent" />
                    </div>
                  ) : null}
                </li>
              ))}
            </ul>
          </Section>
        )}

        {hasProjects && (
          <Section title="Projects">
            <ul className="space-y-4">
              {portfolio.sideProjects.map((project) => (
                <li
                  key={`${project.title}-${project.year}`}
                  className="grid grid-cols-[52px_1fr]"
                >
                  <span className="text-foreground/50 text-xs">
                    {formatYear(project.year.toString())}
                  </span>

                  <div className="flex w-full flex-col overflow-x-hidden">
                    <h3
                      className={cn(
                        "text-foreground text-xs font-medium",
                        project.subtitle ? "mb-1" : "mb-3",
                      )}
                    >
                      {project.title}
                    </h3>
                    {project.subtitle && (
                      <p className="text-foreground/50 mb-3 text-xs">
                        {project.subtitle}
                      </p>
                    )}
                  </div>

                  {Array.isArray(project.images) &&
                  project.images.length > 0 ? (
                    <div className="relative col-span-full">
                      <div className="no-scrollbar flex flex-nowrap gap-2 overflow-x-auto pr-6 pl-[52px]">
                        {project.images.map((image, index) => (
                          <div
                            key={`${index}-${image.src}`}
                            className="bg-muted relative aspect-video min-w-40 overflow-hidden rounded"
                          >
                            <Image
                              src={image.src}
                              alt={image.alt || `${project.title} ${index + 1}`}
                              fill
                              sizes="320px"
                              className="object-cover"
                            />
                          </div>
                        ))}
                      </div>

                      <div className="from-background pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l to-transparent" />
                      <div className="from-background pointer-events-none absolute inset-y-0 left-0 w-[52px] bg-gradient-to-r to-transparent" />
                    </div>
                  ) : null}
                </li>
              ))}
            </ul>
          </Section>
        )}

        {hasEducation && (
          <Section title="Education">
            <ul className="space-y-4">
              {portfolio.education.map((entry, index) => (
                <li
                  key={`${entry.school}-${entry.range.from}-${entry.range.to}`}
                  className="grid grid-cols-[52px_1fr]"
                >
                  <span className="font-heading text-xs font-medium uppercase italic">
                    {formatIntToRoman(index + 1)}.
                  </span>

                  <div className="flex w-full flex-col overflow-x-hidden">
                    <div className="mb-1 flex flex-wrap items-center gap-3">
                      <h3 className="text-foreground text-xs font-medium text-nowrap">
                        {entry.school}
                      </h3>
                      <span className="text-sm font-medium">▸</span>
                      <p className="text-foreground/50 text-xs">
                        {entry.range.to
                          ? formatYear(entry.range.to)
                          : "Present"}
                      </p>
                    </div>
                    {entry.degree && (
                      <p className="text-foreground/50 text-xs">
                        {entry.degree}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </Section>
        )}

        {hasWriting && (
          <Section title="Writing">
            <ul className="space-y-4">
              {portfolio.writing.map((entry) => (
                <li
                  key={`${entry.title}-${entry.year}`}
                  className="grid grid-cols-[52px_1fr]"
                >
                  <span className="text-foreground/50 text-xs">
                    {formatYear(entry.year.toString())}
                  </span>

                  <div className="flex w-full flex-col overflow-x-hidden">
                    <h3
                      className={cn(
                        "text-foreground text-xs font-medium",
                        entry.subtitle ? "mb-1" : "mb-3",
                      )}
                    >
                      {entry.title}
                    </h3>
                    {entry.subtitle && (
                      <p className="text-foreground/50 mb-3 text-xs">
                        {entry.subtitle}
                      </p>
                    )}
                  </div>

                  {Array.isArray(entry.images) && entry.images.length > 0 ? (
                    <div className="relative col-span-full">
                      <div className="no-scrollbar flex flex-nowrap gap-2 overflow-x-auto pr-6 pl-[52px]">
                        {entry.images.map((image, index) => (
                          <div
                            key={`${index}-${image.src}`}
                            className="bg-muted relative aspect-[4/3] min-w-32 overflow-hidden rounded"
                          >
                            <Image
                              src={image.src}
                              alt={image.alt || `${entry.title} ${index + 1}`}
                              fill
                              sizes="320px"
                              className="object-cover"
                            />
                          </div>
                        ))}
                      </div>

                      <div className="from-background pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l to-transparent" />
                      <div className="from-background pointer-events-none absolute inset-y-0 left-0 w-[52px] bg-gradient-to-r to-transparent" />
                    </div>
                  ) : null}
                </li>
              ))}
            </ul>
          </Section>
        )}

        {hasSpeaking && (
          <Section title="Speaking">
            <ul className="space-y-4">
              {portfolio.speaking.map((entry) => (
                <li
                  key={`${entry.title}-${entry.date}`}
                  className="grid grid-cols-[52px_1fr]"
                >
                  <span className="text-foreground/50 text-xs">
                    {formatYear(entry.date.toString())}
                  </span>

                  <div className="flex w-full flex-col overflow-x-hidden">
                    <h3
                      className={cn(
                        "text-foreground text-xs font-medium",
                        entry.subtitle ? "mb-1" : "mb-3",
                      )}
                    >
                      {entry.title}
                    </h3>
                    {entry.subtitle && (
                      <p className="text-foreground/50 mb-3 text-xs">
                        {entry.subtitle}
                      </p>
                    )}
                  </div>

                  {Array.isArray(entry.images) && entry.images.length > 0 ? (
                    <div className="relative col-span-full">
                      <div className="no-scrollbar flex flex-nowrap gap-2 overflow-x-auto pr-6 pl-[52px]">
                        {entry.images.map((image, index) => (
                          <div
                            key={`${index}-${image.src}`}
                            className="bg-muted relative aspect-[4/3] min-w-32 overflow-hidden rounded"
                          >
                            <Image
                              src={image.src}
                              alt={image.alt || `${entry.title} ${index + 1}`}
                              fill
                              sizes="320px"
                              className="object-cover"
                            />
                          </div>
                        ))}
                      </div>

                      <div className="from-background pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l to-transparent" />
                      <div className="from-background pointer-events-none absolute inset-y-0 left-0 w-[52px] bg-gradient-to-r to-transparent" />
                    </div>
                  ) : null}
                </li>
              ))}
            </ul>
          </Section>
        )}
      </div>
    </main>
  );
}

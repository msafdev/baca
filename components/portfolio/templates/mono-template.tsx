import { PiArrowUpRightBold } from "react-icons/pi";
import { TbWorld } from "react-icons/tb";

import type { ReactNode } from "react";

import Link from "next/link";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

import { Menu } from "@/components/menu";

import type { PortfolioTemplateProps } from "../types";
import {
  formatDateRange,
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
  <section className="space-y-4">
    <p className="text-muted-foreground font-mono text-xs tracking-[0.35em] uppercase">
      {title}
    </p>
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

  const websiteUrl = normalizeExternalUrl(portfolio.profile.website?.url);

  return (
    <main className="bg-background text-foreground min-h-svh w-full font-light">
      <div className="mx-auto flex w-full max-w-xl flex-col gap-12 px-6 py-12 md:px-8 md:py-16">
        {menuSessionState && <Menu sessionState={menuSessionState} />}

        <header className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Avatar className="rounded-none size-10">
              <AvatarImage src={profileAvatarSrc} alt={profileAvatarAlt} className="object-cover"/>
              <AvatarFallback>{profileInitials}</AvatarFallback>
            </Avatar>

            <h1 className="text-lg font-medium">
              {portfolio.profile.name.toLowerCase()}
            </h1>
            <p className="text-muted-foreground font-mono text-sm">
              {portfolio.profile.title}
              {profileLocation ? ` · ${profileLocation}` : ""}
            </p>
          </div>
          {websiteUrl && portfolio.profile.website?.label ? (
            <Link
              href={websiteUrl}
              className="text-muted-foreground hover:text-foreground font-mono text-xs tracking-[0.4em] uppercase transition"
              target="_blank"
              rel="noopener noreferrer"
            >
              {portfolio.profile.website.label}
            </Link>
          ) : null}
          {hasSummary ? (
            <p className="text-muted-foreground text-base leading-relaxed">
              {summary}
            </p>
          ) : null}
          {hasContact ? (
            <div className="flex flex-col gap-1 text-sm">
              {contactEntries.map((entry, index) => {
                const href = normalizeExternalUrl(entry.url);
                const label = entry.label ?? entry.value;
                const key = `${entry.value}-${label}`;

                return href ? (
                  <Link
                    key={key}
                    href={href}
                    className="text-foreground/60 hover:text-foreground grid grid-cols-[32px_1fr] text-xs transition"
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
          ) : null}
        </header>

        {hasWork ? (
          <Section title="Experience">
            <ul className="space-y-4 text-sm">
              {portfolio.work.map((entry) => (
                <li key={`${entry.company}-${entry.role}-${entry.range.from}`}>
                  <div className="flex flex-wrap items-baseline gap-2">
                    <span className="font-semibold">{entry.role}</span>
                    <span className="text-muted-foreground">
                      · {entry.company}
                    </span>
                    <span className="text-muted-foreground font-mono text-[11px] tracking-[0.2em] uppercase">
                      {formatDateRange(entry.range)}
                    </span>
                  </div>
                  {entry.location ? (
                    <p className="text-muted-foreground text-xs">
                      {entry.location}
                    </p>
                  ) : null}
                  {entry.url ? (
                    <Link
                      href={entry.url}
                      className="text-primary inline-flex items-center gap-1 text-xs font-medium"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View
                      <PiArrowUpRightBold aria-hidden="true" />
                    </Link>
                  ) : null}
                </li>
              ))}
            </ul>
          </Section>
        ) : null}

        {hasProjects ? (
          <Section title="Projects">
            <ul className="space-y-3 text-sm">
              {portfolio.sideProjects.map((project) => (
                <li key={`${project.title}-${project.year}`}>
                  <div className="flex flex-wrap items-baseline gap-2">
                    <span className="font-semibold">{project.title}</span>
                    {project.subtitle ? (
                      <span className="text-muted-foreground">
                        {project.subtitle}
                      </span>
                    ) : null}
                    <span className="text-muted-foreground font-mono text-[11px] tracking-[0.2em] uppercase">
                      {project.year}
                    </span>
                  </div>
                  {project.url ? (
                    <Link
                      href={project.url}
                      className="text-primary inline-flex items-center gap-1 text-xs font-medium"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Explore
                      <PiArrowUpRightBold aria-hidden="true" />
                    </Link>
                  ) : null}
                </li>
              ))}
            </ul>
          </Section>
        ) : null}

        {hasWriting ? (
          <Section title="Writing">
            <ul className="space-y-3 text-sm">
              {portfolio.writing.map((entry) => (
                <li key={`${entry.title}-${entry.year}`}>
                  <div className="flex flex-wrap items-baseline gap-2">
                    <span className="font-semibold">{entry.title}</span>
                    {entry.subtitle ? (
                      <span className="text-muted-foreground">
                        {entry.subtitle}
                      </span>
                    ) : null}
                    <span className="text-muted-foreground font-mono text-[11px] tracking-[0.2em] uppercase">
                      {entry.year}
                    </span>
                  </div>
                  {entry.url ? (
                    <Link
                      href={entry.url}
                      className="text-primary inline-flex items-center gap-1 text-xs font-medium"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Read
                      <PiArrowUpRightBold aria-hidden="true" />
                    </Link>
                  ) : null}
                </li>
              ))}
            </ul>
          </Section>
        ) : null}

        {hasSpeaking ? (
          <Section title="Speaking">
            <ul className="space-y-3 text-sm">
              {portfolio.speaking.map((entry) => (
                <li key={`${entry.title}-${entry.date}`}>
                  <div className="flex flex-wrap items-baseline gap-2">
                    <span className="font-semibold">{entry.title}</span>
                    {entry.location ? (
                      <span className="text-muted-foreground">
                        {entry.location}
                      </span>
                    ) : null}
                    <span className="text-muted-foreground font-mono text-[11px] tracking-[0.2em] uppercase">
                      {entry.date}
                    </span>
                  </div>
                  {entry.url ? (
                    <Link
                      href={entry.url}
                      className="text-primary inline-flex items-center gap-1 text-xs font-medium"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Details
                      <PiArrowUpRightBold aria-hidden="true" />
                    </Link>
                  ) : null}
                </li>
              ))}
            </ul>
          </Section>
        ) : null}
      </div>
    </main>
  );
}

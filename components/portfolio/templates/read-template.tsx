import { TbLink } from "react-icons/tb";

import type { ReactNode } from "react";

import Image from "next/image";
import Link from "next/link";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

import { ReadMenu } from "@/components/menu";

import { formatYear } from "@/lib/date";
import { cn } from "@/lib/utils";

import type { PortfolioTemplateProps } from "../types";
import {
  formatDateRange,
  getProfileBasics,
  hasPortfolioEntries,
  normalizeContactEntries,
  normalizeExternalUrl,
} from "./helpers";

const TIMELINE_GRID_CLASSES = "grid gap-y-2.5 md:grid-cols-[96px_auto]";
const TIMELINE_LABEL_CLASSES =
  "text-muted-foreground font-mono text-[10px] row-start-2 md:row-start-1 md:mt-px not-md:px-6 lg:text-[11px]";

type SectionProps = {
  title: string;
  children: ReactNode;
  className?: string;
};

const Section = ({ title, children, className }: SectionProps) => (
  <section className={cn("w-full", className)}>
    <header className="mb-4 not-md:px-6">
      <h2 className="text-foreground text-xs font-medium lg:text-sm">
        {title}
      </h2>
    </header>
    {children}
  </section>
);

export function ReadTemplate({
  portfolio,
  menuSessionState,
}: PortfolioTemplateProps) {
  const {
    location: profileLocation,
    avatarSrc: profileAvatarSrc,
    avatarAlt: profileAvatarAlt,
    initials: profileInitials,
    summary: profileSummary,
  } = getProfileBasics(portfolio.profile);

  const hasProfileSummary = profileSummary.length > 0;
  const hasWork = hasPortfolioEntries(portfolio.work);
  const hasWriting = hasPortfolioEntries(portfolio.writing);
  const hasSpeaking = hasPortfolioEntries(portfolio.speaking);
  const hasProjects = hasPortfolioEntries(portfolio.sideProjects);
  const hasEducation = hasPortfolioEntries(portfolio.education);

  const contactEntries = normalizeContactEntries(portfolio.contact);
  const hasContact = contactEntries.length > 0;
  const websiteUrl = normalizeExternalUrl(portfolio.profile.website?.url);

  return (
    <main className="template-read-font bg-background text-foreground min-h-svh w-full text-[13px] sm:text-sm lg:text-base">
      <div className="mx-auto flex w-full max-w-lg flex-col py-10 md:px-8 md:py-16">
        {menuSessionState && <ReadMenu sessionState={menuSessionState} />}

        <div className="mt-8 flex flex-col gap-10">
          <header className="flex flex-col gap-4 not-md:px-6 md:flex-row md:items-start md:gap-8">
            <Avatar className="border-border size-14 border">
              <AvatarImage
                src={profileAvatarSrc}
                alt={profileAvatarAlt}
                className="object-cover"
              />
              <AvatarFallback>{profileInitials}</AvatarFallback>
            </Avatar>
            <div className="space-y-3">
              <div>
                <h1 className="mb-0.5 text-lg font-medium lg:text-xl">
                  {portfolio.profile.name}
                </h1>
                {(portfolio.profile.title || profileLocation) && (
                  <p className="text-muted-foreground flex flex-wrap items-center gap-x-1 gap-y-1 text-[12px] sm:text-sm lg:text-base">
                    {portfolio.profile.title && (
                      <span>{portfolio.profile.title}</span>
                    )}
                    {profileLocation && (
                      <span className="inline-flex items-center gap-1">
                        <span aria-hidden="true">📍</span>
                        <span>{profileLocation}</span>
                      </span>
                    )}
                  </p>
                )}
              </div>
              {portfolio.profile.website?.label && websiteUrl && (
                <Link
                  href={websiteUrl}
                  className="bg-muted hover:bg-muted/60 inline-flex w-fit items-center rounded-full px-3 py-1 text-xs lg:text-sm"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="text-muted-foreground text-xs leading-relaxed lg:text-sm">
                    {portfolio.profile.website.label}
                  </span>
                </Link>
              )}
            </div>
          </header>

          {hasProfileSummary && (
            <Section title="About">
              <p className="text-muted-foreground not-md:px-6">
                {profileSummary}
              </p>
            </Section>
          )}

          {hasWork && (
            <Section title="Work Experience">
              <ul className="list-none space-y-4">
                {portfolio.work.map((role) => (
                  <li key={`${role.company}-${role.role}-${role.range.from}`}>
                    <article className={TIMELINE_GRID_CLASSES}>
                      <span className={TIMELINE_LABEL_CLASSES}>
                        {formatDateRange(role.range)}
                      </span>

                      <div className="space-y-0.5 not-md:px-6">
                        <div className="flex items-center gap-2">
                          {role.url ? (
                            <Link
                              href={role.url}
                              className="flex items-center gap-2"
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <h3 className="text-[13px] leading-tight font-medium lg:text-sm">
                                {role.role}
                              </h3>
                              <span className="bg-muted text-muted-foreground rounded p-0.5">
                                <TbLink size={10} />
                              </span>
                            </Link>
                          ) : (
                            <h3 className="text-[13px] leading-tight font-medium lg:text-sm">
                              {role.role} at {role.company}
                            </h3>
                          )}
                        </div>
                        <div className="flex items-center gap-1">
                          <span className="text-muted-foreground text-[9px] leading-0 lg:text-[10px]">
                            @
                          </span>
                          <p className="text-muted-foreground text-xs leading-relaxed lg:text-sm">
                            {role.company}
                          </p>
                        </div>
                        <p className="text-muted-foreground text-xs leading-relaxed lg:text-sm">
                          {role.location}
                        </p>
                      </div>

                      {hasPortfolioEntries(role.images) && (
                        <div className="relative col-span-full not-md:px-6">
                          <div className="no-scrollbar flex flex-nowrap gap-2 overflow-x-auto pr-5 md:pl-24">
                            {role.images.map((image, index) => (
                              <Image
                                key={`${index}-${image.src}`}
                                src={image.src}
                                alt={
                                  image.alt || `${role.company} ${index + 1}`
                                }
                                width={196}
                                height={96}
                                sizes="196px"
                                className="max-h-24 w-auto rounded object-cover"
                              />
                            ))}
                          </div>
                          <div className="from-background pointer-events-none absolute inset-y-0 right-0 w-6 bg-linear-to-l to-transparent md:w-12" />
                          <div className="from-background pointer-events-none absolute inset-y-0 left-0 w-6 bg-linear-to-r to-transparent md:w-24" />
                        </div>
                      )}
                    </article>
                  </li>
                ))}
              </ul>
            </Section>
          )}

          {hasWriting && (
            <Section title="Writing">
              <ul className="list-none space-y-4">
                {portfolio.writing.map((piece) => (
                  <li key={`${piece.title}-${piece.year}`}>
                    <article className={TIMELINE_GRID_CLASSES}>
                      <span className={TIMELINE_LABEL_CLASSES}>
                        {piece.year}
                      </span>

                      <div className="space-y-0.5 not-md:px-6">
                        <div className="flex items-center gap-2">
                          {piece.url ? (
                            <Link
                              href={piece.url}
                              className="flex items-center gap-2"
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <h3 className="text-[13px] leading-tight font-medium lg:text-sm">
                                {piece.title}
                              </h3>
                              <span className="bg-muted text-muted-foreground rounded p-0.5">
                                <TbLink size={10} />
                              </span>
                            </Link>
                          ) : (
                            <h3 className="text-[13px] leading-tight font-medium lg:text-sm">
                              {piece.title}
                            </h3>
                          )}
                        </div>
                        {piece.subtitle && (
                          <p className="text-muted-foreground text-xs leading-relaxed lg:text-sm">
                            {piece.subtitle}
                          </p>
                        )}
                      </div>

                      {hasPortfolioEntries(piece.images) && (
                        <div className="relative col-span-full not-md:px-6">
                          <div className="no-scrollbar flex flex-nowrap gap-2 overflow-x-auto pr-5 md:pl-24">
                            {piece.images.map((image, index) => (
                              <Image
                                key={`${index}-${image.src}`}
                                src={image.src}
                                alt={
                                  image.alt ||
                                  `${piece.title} image ${index + 1}`
                                }
                                width={196}
                                height={96}
                                sizes="196px"
                                className="max-h-24 w-auto rounded object-cover"
                              />
                            ))}
                          </div>
                          <div className="from-background pointer-events-none absolute inset-y-0 right-0 w-6 bg-linear-to-l to-transparent md:w-12" />
                          <div className="from-background pointer-events-none absolute inset-y-0 left-0 w-6 bg-linear-to-r to-transparent md:w-24" />
                        </div>
                      )}
                    </article>
                  </li>
                ))}
              </ul>
            </Section>
          )}

          {hasSpeaking && (
            <Section title="Speaking">
              <ul className="list-none space-y-4">
                {portfolio.speaking.map((talk) => (
                  <li key={`${talk.title}-${talk.date}`}>
                    <article className={TIMELINE_GRID_CLASSES}>
                      <span className={TIMELINE_LABEL_CLASSES}>
                        {formatYear(talk.date)}
                      </span>

                      <div className="space-y-0.5 not-md:px-6">
                        <div className="flex items-center gap-2">
                          {talk.url ? (
                            <Link
                              href={talk.url}
                              className="flex items-center gap-2"
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <h3 className="text-[13px] leading-tight font-medium lg:text-sm">
                                {talk.title}
                              </h3>
                              <span className="bg-muted text-muted-foreground rounded p-0.5">
                                <TbLink size={10} />
                              </span>
                            </Link>
                          ) : (
                            <h3 className="text-[13px] leading-tight font-medium lg:text-sm">
                              {talk.title}
                            </h3>
                          )}
                        </div>
                        {talk.subtitle && (
                          <p className="text-muted-foreground text-xs leading-relaxed lg:text-sm">
                            {talk.subtitle}
                          </p>
                        )}
                        {talk.location && (
                          <p className="text-muted-foreground text-xs leading-relaxed lg:text-sm">
                            {talk.location}
                          </p>
                        )}
                      </div>

                      {hasPortfolioEntries(talk.images) && (
                        <div className="relative col-span-full not-md:px-6">
                          <div className="no-scrollbar flex flex-nowrap gap-2 overflow-x-auto pr-5 md:pl-24">
                            {talk.images.map((image, index) => (
                              <Image
                                key={`${index}-${image.src}`}
                                src={image.src}
                                alt={
                                  image.alt ||
                                  `${talk.title} image ${index + 1}`
                                }
                                width={196}
                                height={96}
                                sizes="196px"
                                className="max-h-24 w-auto rounded object-cover"
                              />
                            ))}
                          </div>
                          <div className="from-background pointer-events-none absolute inset-y-0 right-0 w-6 bg-linear-to-l to-transparent md:w-12" />
                          <div className="from-background pointer-events-none absolute inset-y-0 left-0 w-6 bg-linear-to-r to-transparent md:w-24" />
                        </div>
                      )}
                    </article>
                  </li>
                ))}
              </ul>
            </Section>
          )}

          {hasProjects && (
            <Section title="Side Projects">
              <ul className="list-none space-y-4">
                {portfolio.sideProjects.map((project) => (
                  <li key={`${project.title}-${project.year}`}>
                    <article className={TIMELINE_GRID_CLASSES}>
                      <span className={TIMELINE_LABEL_CLASSES}>
                        {project.year}
                      </span>

                      <div className="space-y-0.5 not-md:px-6">
                        <div className="flex items-center gap-2">
                          {project.url ? (
                            <Link
                              href={project.url}
                              className="flex items-center gap-2"
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <h3 className="text-[13px] leading-tight font-medium lg:text-sm">
                                {project.title}
                              </h3>
                              <span className="bg-muted text-muted-foreground rounded p-0.5">
                                <TbLink size={10} />
                              </span>
                            </Link>
                          ) : (
                            <h3 className="text-[13px] leading-tight font-medium lg:text-sm">
                              {project.title}
                            </h3>
                          )}
                        </div>
                        {project.subtitle && (
                          <p className="text-muted-foreground text-xs leading-relaxed lg:text-sm">
                            {project.subtitle}
                          </p>
                        )}
                      </div>

                      {hasPortfolioEntries(project.images) && (
                        <div className="relative col-span-full not-md:px-6">
                          <div className="no-scrollbar flex flex-nowrap gap-2 overflow-x-auto pr-5 md:pl-24">
                            {project.images.map((image, index) => (
                              <Image
                                key={`${index}-${image.src}`}
                                src={image.src}
                                alt={
                                  image.alt ||
                                  `${project.title} image ${index + 1}`
                                }
                                width={196}
                                height={96}
                                sizes="196px"
                                className="max-h-24 w-auto rounded object-cover"
                              />
                            ))}
                          </div>
                          <div className="from-background pointer-events-none absolute inset-y-0 right-0 w-6 bg-linear-to-l to-transparent md:w-12" />
                          <div className="from-background pointer-events-none absolute inset-y-0 left-0 w-6 bg-linear-to-r to-transparent md:w-24" />
                        </div>
                      )}
                    </article>
                  </li>
                ))}
              </ul>
            </Section>
          )}

          {hasEducation && (
            <Section title="Education">
              <ul className="list-none space-y-4">
                {portfolio.education.map((school) => (
                  <li key={`${school.school}-${school.degree}`}>
                    <article className={TIMELINE_GRID_CLASSES}>
                      <span className={TIMELINE_LABEL_CLASSES}>
                        {formatDateRange(school.range)}
                      </span>

                      <div className="space-y-0.5 not-md:px-6">
                        <h3 className="text-[13px] leading-tight font-medium lg:text-sm">
                          {school.degree}
                        </h3>
                        <p className="text-muted-foreground text-xs leading-relaxed lg:text-sm">
                          {school.school}
                        </p>
                        <p className="text-muted-foreground text-xs leading-relaxed lg:text-sm">
                          {school.location}
                        </p>
                      </div>
                    </article>
                  </li>
                ))}
              </ul>
            </Section>
          )}

          {hasContact && (
            <Section title="Contact">
              <dl className="space-y-2">
                {contactEntries.map((item) => {
                  const href = normalizeExternalUrl(item.url);
                  return (
                    <div
                      key={`${item.label}-${item.value}`}
                      className="grid gap-y-1 not-md:px-6 md:grid-cols-[96px_auto]"
                    >
                      <dt className="text-muted-foreground text-xs leading-relaxed lg:text-sm">
                        {item.label}
                      </dt>
                      <dd className="text-foreground text-[13px] sm:text-sm lg:text-base">
                        {href ? (
                          <Link
                            href={href}
                            className="transition-colors hover:underline"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {item.value}
                          </Link>
                        ) : (
                          item.value
                        )}
                      </dd>
                    </div>
                  );
                })}
              </dl>
            </Section>
          )}
        </div>
      </div>
    </main>
  );
}

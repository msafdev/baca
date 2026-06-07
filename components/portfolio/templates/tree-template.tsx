import { PiAsteriskBold } from "react-icons/pi";
import { TbArrowUpRight, TbMap2 } from "react-icons/tb";

import type { ReactNode } from "react";

import Image from "next/image";
import Link from "next/link";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

import { TreeMenu } from "@/components/menu";

import { formatYear } from "@/lib/date";

import type { PortfolioTemplateProps } from "../types";
import {
  formatDateRange,
  getProfileBasics,
  hasPortfolioEntries,
  normalizeContactEntries,
  normalizeExternalUrl,
} from "./helpers";

type SectionGroupProps = {
  label: string;
  children: ReactNode;
};

function SectionGroup({ label, children }: SectionGroupProps) {
  const rotation = Math.floor(Math.random() * 41) - 20;

  return (
    <div className="w-full space-y-2">
      <div className="mt-4 flex items-center gap-x-2">
        <PiAsteriskBold
          size={16}
          className="text-amber-600"
          style={{ transform: `rotate(${rotation}deg)` }}
        />
        <h2 className="text-foreground text-[12px] font-semibold sm:text-sm lg:text-base">
          {label}
        </h2>
      </div>
      <div>{children}</div>
    </div>
  );
}

type AccordionSectionItem = {
  key: string;
  href?: string;
  label: string;
  sublabel?: string;
  badge?: string;
  images?: { src: string; alt?: string }[];
  imageAltPrefix?: string;
};

type AccordionSectionProps = {
  items: AccordionSectionItem[];
};

function AccordionSection({ items }: AccordionSectionProps) {
  return (
    <Accordion type="single" collapsible className="w-full">
      {items.map((item) => (
        <AccordionItem key={item.key} value={item.key} className="border-none">
          <AccordionTrigger
            className="group/tree-accordion cursor-pointer py-3 text-[14px] font-medium hover:no-underline lg:text-[15px]"
            chevron={false}
          >
            <span className="group-hover/tree-accordion:decoration-foreground flex-1 text-left underline decoration-transparent underline-offset-2 transition">
              {item.label}
            </span>
            {item.badge && (
              <span
                className="rounded-sm border border-dashed border-amber-400/20 bg-amber-400/20 px-2 py-1 text-[9px] leading-none font-medium text-amber-900 md:text-[10px]"
                style={{
                  transform: `rotate(${Math.floor(Math.random() * 5) - 2}deg)`,
                }}
              >
                {item.badge}
              </span>
            )}
          </AccordionTrigger>
          <AccordionContent>
            <div className="space-y-3">
              {item.sublabel && (
                <p className="text-muted-foreground text-[12px] lg:text-[13px]">
                  {item.sublabel}
                </p>
              )}
              {hasPortfolioEntries(item.images) && (
                <div className="relative">
                  <div className="no-scrollbar flex flex-nowrap gap-2 overflow-x-auto pr-4">
                    {item.images!.map((image, index) => (
                      <Image
                        key={`${index}-${image.src}`}
                        src={image.src}
                        alt={
                          image.alt ||
                          `${item.imageAltPrefix ?? ""} ${index + 1}`
                        }
                        width={196}
                        height={96}
                        sizes="196px"
                        className="h-24 w-auto shrink-0 rounded object-cover"
                      />
                    ))}
                  </div>
                  <div className="from-background pointer-events-none absolute inset-y-0 right-0 w-6 bg-linear-to-l to-transparent" />
                  <div className="from-background pointer-events-none absolute inset-y-0 left-0 w-6 bg-linear-to-r to-transparent" />
                </div>
              )}
              {item.href && (
                <Link
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/link text-muted-foreground hover:text-foreground inline-flex items-center gap-1 text-[12px] font-medium transition lg:text-[13px]"
                >
                  Visit
                  <TbArrowUpRight
                    size={13}
                    className="transition group-hover/link:-rotate-45"
                  />
                </Link>
              )}
            </div>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

export function TreeTemplate({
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

  const hasWork = hasPortfolioEntries(portfolio.work);
  const hasWriting = hasPortfolioEntries(portfolio.writing);
  const hasSpeaking = hasPortfolioEntries(portfolio.speaking);
  const hasProjects = hasPortfolioEntries(portfolio.sideProjects);
  const hasEducation = hasPortfolioEntries(portfolio.education);

  const contactEntries = normalizeContactEntries(portfolio.contact);
  const hasContact = contactEntries.length > 0;
  const websiteUrl = normalizeExternalUrl(portfolio.profile.website?.url);

  return (
    <main className="template-tree-font bg-background text-foreground min-h-svh w-full text-[13px] lg:text-[14px]">
      <div className="mx-auto flex w-full max-w-lg flex-col items-center gap-8 px-4 py-12 md:py-20">
        {menuSessionState && <TreeMenu sessionState={menuSessionState} />}

        <header className="flex w-full flex-col items-center gap-4 text-center">
          <div
            className="rounded-full border border-dashed border-zinc-300/60 bg-zinc-400/10 p-1"
            style={{
              transform: `rotate(${Math.floor(Math.random() * 5) - 2}deg)`,
            }}
          >
            <Avatar className="size-24">
              <AvatarImage
                src={profileAvatarSrc}
                alt={profileAvatarAlt}
                className="object-cover"
              />
              <AvatarFallback className="text-lg font-semibold lg:text-xl">
                {profileInitials}
              </AvatarFallback>
            </Avatar>
          </div>

          <div className="space-y-2">
            <h1 className="text-lg font-semibold tracking-tight md:text-xl lg:text-2xl">
              {portfolio.profile.name}
            </h1>

            <div className="flex flex-wrap items-center justify-center gap-4 text-sm">
              {portfolio.profile.title && (
                <span className="text-foreground font-medium">
                  {portfolio.profile.title}
                </span>
              )}

              {profileLocation && (
                <span
                  className="inline-flex items-center gap-1 rounded-md border border-dashed border-emerald-300/60 bg-emerald-400/10 px-2 py-1 text-xs text-emerald-900"
                  style={{
                    transform: `rotate(${Math.floor(Math.random() * 3) - 1}deg)`,
                  }}
                >
                  <TbMap2 size={12} />
                  {profileLocation}
                </span>
              )}
            </div>
          </div>

          {profileSummary && (
            <p className="text-muted-foreground my-2 max-w-sm text-xs lg:text-sm">
              {profileSummary}
            </p>
          )}

          {portfolio.profile.website?.label && websiteUrl && (
            <Button
              asChild
              variant="ghost"
              size="sm"
              className="group/button flex h-fit w-fit items-center gap-2 rounded-[7px] bg-sky-400/10 px-0.5 py-0.5 text-xs text-sky-900 transition hover:bg-sky-400/20 hover:text-sky-800 md:text-sm"
              style={{
                transform: `rotate(${Math.floor(Math.random() * 5) - 2}deg)`,
              }}
            >
              <Link href={websiteUrl} target="_blank" rel="noopener noreferrer">
                <span className="inline-flex items-center gap-1 rounded-[5px] border border-dashed border-sky-300/60 px-2 py-1 leading-none">
                  {portfolio.profile.website.label}
                  <TbArrowUpRight
                    size={14}
                    className="-mr-0.4 transition group-hover/button:-rotate-45"
                  />
                </span>
              </Link>
            </Button>
          )}
        </header>

        <div className="mt-6 flex w-full flex-col gap-10">
          {hasWork && (
            <section id="section-work" className="scroll-mt-20">
              <SectionGroup label="Work Experience">
                <AccordionSection
                  items={portfolio.work.map((role) => ({
                    key: `${role.company}-${role.role}-${role.range.from}`,
                    href: role.url,
                    label: `${role.role} · ${role.company}`,
                    sublabel: role.location,
                    badge: formatDateRange(role.range),
                    images: role.images,
                    imageAltPrefix: role.company,
                  }))}
                />
              </SectionGroup>
            </section>
          )}

          {hasWriting && (
            <section id="section-writing" className="scroll-mt-20">
              <SectionGroup label="Writing">
                <AccordionSection
                  items={portfolio.writing.map((piece) => ({
                    key: `${piece.title}-${piece.year}`,
                    href: piece.url,
                    label: piece.title,
                    sublabel: piece.subtitle,
                    badge: String(piece.year),
                    images: piece.images,
                    imageAltPrefix: piece.title,
                  }))}
                />
              </SectionGroup>
            </section>
          )}

          {hasSpeaking && (
            <section id="section-speaking" className="scroll-mt-20">
              <SectionGroup label="Speaking">
                <AccordionSection
                  items={portfolio.speaking.map((talk) => ({
                    key: `${talk.title}-${talk.date}`,
                    href: talk.url,
                    label: talk.title,
                    sublabel: talk.location || talk.subtitle,
                    badge: formatYear(talk.date),
                    images: talk.images,
                    imageAltPrefix: talk.title,
                  }))}
                />
              </SectionGroup>
            </section>
          )}

          {hasProjects && (
            <section id="section-projects" className="scroll-mt-20">
              <SectionGroup label="Side Projects">
                <AccordionSection
                  items={portfolio.sideProjects.map((project) => ({
                    key: `${project.title}-${project.year}`,
                    href: project.url,
                    label: project.title,
                    sublabel: project.subtitle,
                    badge: String(project.year),
                    images: project.images,
                    imageAltPrefix: project.title,
                  }))}
                />
              </SectionGroup>
            </section>
          )}

          {hasEducation && (
            <section id="section-education" className="scroll-mt-20">
              <SectionGroup label="Education">
                <AccordionSection
                  items={portfolio.education.map((school) => ({
                    key: `${school.school}-${school.degree}`,
                    label: school.degree,
                    sublabel: school.school,
                    badge: formatDateRange(school.range),
                  }))}
                />
              </SectionGroup>
            </section>
          )}

          {hasContact && (
            <section id="section-contact" className="scroll-mt-20">
              <SectionGroup label="Contact">
                <div className="flex flex-wrap gap-2">
                  {contactEntries.map((item) => {
                    const href = normalizeExternalUrl(item.url);

                    if (!href) return null;

                    return (
                      <Button
                        key={`${item.label}-${item.value}`}
                        asChild
                        variant="ghost"
                        size="sm"
                        className="group/contact h-fit rounded-[7px] bg-zinc-400/10 px-0.5 py-0.5 text-sm text-zinc-900 transition hover:bg-zinc-400/20 hover:text-zinc-800"
                      >
                        <Link
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <span className="inline-flex items-center gap-1 rounded-[5px] border border-dashed border-zinc-300/60 px-2 py-1 leading-none">
                            {item.label}
                            <TbArrowUpRight
                              size={14}
                              className="transition group-hover/contact:-rotate-45"
                            />
                          </span>
                        </Link>
                      </Button>
                    );
                  })}
                </div>
              </SectionGroup>
            </section>
          )}
        </div>
      </div>
    </main>
  );
}

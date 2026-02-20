import {
  PiCalendarDuotone,
  PiFastForwardDuotone,
  PiRssDuotone,
} from "react-icons/pi";

import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";

import { AnimationProvider } from "@/components/providers/animation-provider";

export function HomeSection() {
  return (
    <AnimationProvider className="flex w-full max-w-xl flex-col items-start gap-y-8 md:gap-y-16">
      <div className="flex flex-col items-start gap-y-6 md:gap-y-12">
        {/* Badge */}
        <div className="flex items-center gap-3">
          <span className="relative mt-0.5 flex size-1.5 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-pulse rounded-full bg-emerald-400"></span>
            <span className="relative inline-flex size-1.5 shrink-0 rounded-full bg-emerald-500"></span>
          </span>
          <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
            Live now
          </span>
        </div>

        {/* Hero Text */}
        <div className="space-y-4 text-left">
          <h1 className="font-heading text-foreground/60 text-xl leading-snug font-semibold tracking-normal sm:text-2xl [&_svg]:inline [&_svg]:size-5">
            Your beautiful online{" "}
            <span className="text-foreground">
              <PiRssDuotone /> portfolio
            </span>
            <br />
            From{" "}
            <span className="text-foreground">
              showcasing <PiFastForwardDuotone />
            </span>{" "}
            work to landing{" "}
            <span className="text-foreground">
              clients <PiCalendarDuotone />
            </span>
          </h1>
          <p className="text-muted-foreground text-sm text-pretty sm:text-base">
            Forget messy links, outdated resumes, or scattered projects. Use{" "}
            <span className="text-foreground font-medium">Linked</span> to
            create a sleek personal page, highlight your best work, share
            contact details, and grow your audience effortlessly.
          </p>
        </div>
      </div>

      {/* Call to Action */}
      <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center md:justify-start">
        <Button
          size="sm"
          asChild
          className="border-t-px h-fit border-zinc-600 px-3 py-1.5 shadow-xs"
        >
          <Link href="/auth/login">Join Linked</Link>
        </Button>
      </div>

      {/* Hero Image */}
      <div className="relative aspect-video h-auto w-full">
        <Image
          src="/images/hero.webp"
          alt="Hero image"
          fill
          sizes="(max-width: 768px) 100vw, 800px"
          className="z-10 rounded object-contain"
          priority
        />
        <div className="bg-muted absolute -bottom-4 left-0 h-full w-full scale-95 rounded blur md:-bottom-6" />
      </div>
    </AnimationProvider>
  );
}

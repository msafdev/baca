import {
  HiCamera,
  HiMiniBeaker,
  HiMiniBookOpen,
  HiMiniBriefcase,
  HiMiniCodeBracket,
  HiMiniPaintBrush,
  HiMiniPencilSquare,
  HiMiniRocketLaunch,
  HiMiniUser,
} from "react-icons/hi2";

import { AnimationProvider } from "@/components/providers/animation-provider";

type Person = {
  title: string;
  icon: React.ReactNode;
};

const people: Person[] = [
  {
    title: "Photographers",
    icon: (
      <div className="rounded-full border border-blue-600 bg-blue-500 p-1.5">
        <HiCamera size={14} className="shrink-0 text-white" />
      </div>
    ),
  },
  {
    title: "Artists",
    icon: (
      <div className="rounded-full border border-pink-600 bg-pink-500 p-1.5">
        <HiMiniPaintBrush size={14} className="shrink-0 text-white" />
      </div>
    ),
  },
  {
    title: "Engineers",
    icon: (
      <div className="rounded-full border border-sky-600 bg-sky-500 p-1.5">
        <HiMiniCodeBracket size={14} className="shrink-0 text-white" />
      </div>
    ),
  },
  {
    title: "Writers",
    icon: (
      <div className="rounded-full border border-amber-600 bg-amber-500 p-1.5">
        <HiMiniPencilSquare size={14} className="shrink-0 text-white" />
      </div>
    ),
  },
  {
    title: "Researchers",
    icon: (
      <div className="rounded-full border border-teal-600 bg-teal-500 p-1.5">
        <HiMiniBeaker size={14} className="shrink-0 text-white" />
      </div>
    ),
  },
  {
    title: "Freelancers",
    icon: (
      <div className="rounded-full border border-orange-600 bg-orange-500 p-1.5">
        <HiMiniBriefcase size={14} className="shrink-0 text-white" />
      </div>
    ),
  },
  {
    title: "Founders",
    icon: (
      <div className="rounded-full border border-cyan-600 bg-cyan-500 p-1.5">
        <HiMiniRocketLaunch size={14} className="shrink-0 text-white" />
      </div>
    ),
  },
  {
    title: "Educators",
    icon: (
      <div className="rounded-full border border-emerald-600 bg-emerald-500 p-1.5">
        <HiMiniBookOpen size={14} className="shrink-0 text-white" />
      </div>
    ),
  },
  {
    title: "Designers",
    icon: (
      <div className="rounded-full border border-fuchsia-600 bg-fuchsia-500 p-1.5">
        <HiMiniUser size={14} className="shrink-0 text-white" />
      </div>
    ),
  },
];

// Duplicate the list so the loop feels seamless
const loopedPeople = [...people, ...people];

export function AboutSection() {
  return (
    <AnimationProvider className="w-full max-w-lg space-y-4">
      <h2 className="font-heading text-left text-lg font-semibold sm:text-xl">
        What is Linked?
      </h2>

      <p className="text-muted-foreground text-left text-sm sm:text-base">
        <span className="text-foreground font-medium">Linked</span> is a hub for
        all your online presence. Pick a personalized portfolio template to
        showcase your work. Share projects, skills, and contact details in one
        sleek page.
      </p>

      <div className="relative w-full overflow-hidden py-4">
        <div className="from-background pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r to-transparent" />
        <div className="from-background pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l to-transparent" />

        <div className="animate-linked-marquee xs:gap-8 flex w-max gap-6">
          {loopedPeople.map((person, i) => (
            <div
              key={`${person.title}-${i}`}
              className="flex shrink-0 items-center gap-3"
            >
              {person.icon}
              <span className="text-foreground text-sm font-medium whitespace-nowrap sm:text-base">
                {person.title}
              </span>
            </div>
          ))}
        </div>
      </div>

      <p className="text-muted-foreground text-left text-sm sm:text-base">
        Whether you're a freelancer, artist, developer, or a photographer,
        <span className="text-foreground font-medium"> Linked</span> makes it
        easy to build your brand and grow your network.
      </p>
    </AnimationProvider>
  );
}

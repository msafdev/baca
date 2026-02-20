import { AnimationProvider } from "@/components/providers/animation-provider";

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
      <p className="text-muted-foreground text-left text-sm sm:text-base">
        Whether you're a freelancer, artist, developer, or a photographer,
        <span className="text-foreground font-medium"> Linked</span> makes it
        easy to build your brand and grow your network.
      </p>
    </AnimationProvider>
  );
}

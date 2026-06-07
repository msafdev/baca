import { Button } from "@/components/ui/button";

import { AnimationProvider } from "@/components/providers/animation-provider";

export function PricingSection() {
  return (
    <AnimationProvider className="w-full max-w-lg space-y-6">
      {/* Header */}
      <div className="space-y-4">
        <h2 className="font-heading text-left text-lg font-semibold sm:text-xl">
          Simple pricing
        </h2>
        <p className="text-muted-foreground text-left text-sm sm:text-base">
          <span className="text-foreground font-medium">Linked</span> is free
          with a full-featured default template. Pay once to unlock multiple
          premium templates, updates, and long-term support.
        </p>

        <div className="flex flex-row gap-3">
          <div className="bg-primary h-auto w-0.5 rounded-full" />
          <p className="text-foreground text-left text-sm">
            Compare this to Link-in-bio tools that charge monthly fees. Pay
            once, keep your money, and use it forever.
          </p>
        </div>
      </div>

      {/* CTA */}
      <div className="flex justify-start">
        <Button size="sm" className="h-fit px-3 py-1.5">
          Get Lifetime Access
        </Button>
      </div>
    </AnimationProvider>
  );
}

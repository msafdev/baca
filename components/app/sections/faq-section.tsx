import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import { AnimationProvider } from "@/components/providers/animation-provider";

export function FaqSection() {
  return (
    <AnimationProvider className="w-full max-w-lg space-y-4">
      <h2 className="font-heading text-left text-lg font-semibold sm:text-xl">
        FAQ
      </h2>
      <Accordion
        type="single"
        collapsible
        className="w-full"
        defaultValue="item-1"
      >
        <AccordionItem value="item-1">
          <AccordionTrigger>Is Linked really free?</AccordionTrigger>
          <AccordionContent>
            Yes! Linked is free to use with optional premium features available
            for a small fee
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-2">
          <AccordionTrigger>
            Am I able to change my template later?
          </AccordionTrigger>
          <AccordionContent>
            Yes, you can change your template at any time
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-3">
          <AccordionTrigger>Can I use my own domain?</AccordionTrigger>
          <AccordionContent>
            Not yet, but we plan to support custom domains in the near future
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-4">
          <AccordionTrigger>How do I contact support?</AccordionTrigger>
          <AccordionContent>
            You can contact support by emailing support@linked.com
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-5">
          <AccordionTrigger>Can I export my data?</AccordionTrigger>
          <AccordionContent>
            Yes, you will be able to export your profile and content in a
            standard format so you can move it if needed.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-6">
          <AccordionTrigger>Is my information private?</AccordionTrigger>
          <AccordionContent>
            Yes. We take privacy seriously and only share what you explicitly
            choose to publish on your profile.
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-7">
          <AccordionTrigger>
            Can I share my profile with others?
          </AccordionTrigger>
          <AccordionContent>
            Absolutely. You can share a direct link to your profile or use the
            built-in share options once your profile is published.
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </AnimationProvider>
  );
}

import { PiSpinnerBold } from "react-icons/pi";

import { Suspense } from "react";

import type { Metadata } from "next";

import { RegisterSection } from "@/components/dashboard/forms/register-section";

import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Register",
  description:
    "Join Linked to craft a polished public portfolio and manage every section from one dashboard.",
  robots: {
    index: false,
  },
  openGraph: {
    title: `Register | ${SITE_NAME}`,
    description:
      "Start your Linked portfolio and manage your content with an all-in-one dashboard.",
  },
  twitter: {
    title: `Register | ${SITE_NAME}`,
    description:
      "Start your Linked portfolio and manage your content with an all-in-one dashboard.",
  },
};

export default function Page() {
  return (
    <Suspense fallback={<RegisterFallback />}>
      <RegisterSection />
    </Suspense>
  );
}

function RegisterFallback() {
  return (
    <main className="bg-background text-foreground grid min-h-svh md:grid-cols-2">
      <section className="flex w-full items-center justify-center border-r border-dashed px-6 py-12 md:flex-1 md:px-16">
        <div className="w-full max-w-sm">
          <PiSpinnerBold
            className="text-muted-foreground mx-auto size-5 animate-spin"
            aria-hidden="true"
          />
          <span className="sr-only">Loading register form</span>
        </div>
      </section>
      <section className="relative hidden flex-1 overflow-hidden bg-[#F8F8F8] md:block" />
    </main>
  );
}

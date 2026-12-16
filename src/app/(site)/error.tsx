"use client";

import Section from "@/src/components/common/Section";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <Section className="page-top pb-28 bg-primary text-white">
      <div className="flex max-w-xl flex-col gap-6">
        <p className="type-overline text-accent-bright">Something went wrong</p>
        <h1 className="type-display-md capitalize tracking-[0.07em]!">We couldn&apos;t load this page.</h1>
        <p className="type-body-lg text-white/70">Please try again. If the problem continues, contact us directly.</p>
        <button
          type="button"
          onClick={reset}
          className="type-button w-fit bg-white px-4 py-2 text-primary transition-colors hover:bg-surface"
        >
          Try again
        </button>
      </div>
    </Section>
  );
}

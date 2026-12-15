"use client";

import { useEffect } from "react";
import { AyvorLogo } from "@/components/brand/AyvorLogo";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-ivory px-6 text-center">
      <AyvorLogo variant="descriptor" size="md" className="mb-10" />
      <p className="font-ui text-xs uppercase tracking-[0.22em] text-terracotta">
        System Notice
      </p>
      <h1 className="mt-3 font-serif text-3xl text-charcoal sm:text-4xl">
        Something unexpected interrupted this view.
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-charcoal-muted">
        Please reload the interface to restore the page. If the issue persists,
        try again in a moment.
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-8 inline-flex items-center justify-center rounded-full bg-charcoal px-7 py-3.5 font-ui text-xs font-medium uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-terracotta"
      >
        Restore View
      </button>
    </div>
  );
}

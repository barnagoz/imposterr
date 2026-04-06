"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import { useImposterStore } from "@/store/imposter-store";

type HydratedViewProps = {
  children: ReactNode;
};

export function HydratedView({ children }: HydratedViewProps) {
  const hasHydrated = useImposterStore((state) => state.hasHydrated);

  if (!hasHydrated) {
    return (
      <div className="mx-auto w-full max-w-xl px-4 py-8">
        <div className="mb-4 rounded-xl bg-zinc-950 p-2 dark:bg-black">
          <Image
            src="/imposterr-logo.svg"
            alt="Imposterr"
            width={760}
            height={120}
            className="h-auto w-full"
            priority
          />
        </div>
        <p className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 text-sm text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
          Loading saved game data...
        </p>
      </div>
    );
  }

  return <>{children}</>;
}



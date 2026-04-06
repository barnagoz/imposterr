"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { HydratedView } from "@/components/hydrated-view";
import { SetupForm } from "@/components/setup-form";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { defaultLastSetup } from "@/lib/defaults";
import { useImposterStore } from "@/store/imposter-store";

export default function SetupPage() {
  const router = useRouter();
  const wordSets = useImposterStore((state) => state.wordSets);
  const lastSetup = useImposterStore((state) => state.lastSetup);
  const activeRound = useImposterStore((state) => state.activeRound);
  const saveLastSetup = useImposterStore((state) => state.saveLastSetup);
  const startRoundFromSetup = useImposterStore((state) => state.startRoundFromSetup);

  useEffect(() => {
    if (activeRound && !activeRound.isComplete) {
      router.replace("/play");
    }
  }, [activeRound, router]);

  return (
    <HydratedView>
      <AppShell
        title="Game Setup"
        subtitle="Enter player names, choose imposters, and pick a word set for this round."
      >
        {wordSets.length === 0 ? (
          <Card className="space-y-3">
            <p className="text-sm text-zinc-600 dark:text-zinc-300">
              You need at least one word set before starting.
            </p>
            <Link href="/words" className="block">
              <Button fullWidth>Manage Word Sets</Button>
            </Link>
          </Card>
        ) : (
          <SetupForm
            wordSets={wordSets}
            defaultValue={{
              ...(lastSetup ?? defaultLastSetup),
              wordSetId: wordSets.some((set) => set.id === (lastSetup?.wordSetId ?? ""))
                ? (lastSetup?.wordSetId ?? wordSets[0].id)
                : wordSets[0].id,
            }}
            onStart={(setup) => {
              const saveResult = saveLastSetup(setup);
              if (!saveResult.ok) {
                return saveResult;
              }

              const startResult = startRoundFromSetup(setup);
              if (startResult.ok) {
                router.push("/play");
              }

              return startResult;
            }}
          />
        )}

        <Link href="/" className="block">
          <Button fullWidth variant="secondary">
            Back Home
          </Button>
        </Link>
      </AppShell>
    </HydratedView>
  );
}


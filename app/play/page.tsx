"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AppShell } from "@/components/app-shell";
import { HydratedView } from "@/components/hydrated-view";
import { PassDeviceScreen } from "@/components/pass-device-screen";
import { RevealCard } from "@/components/reveal-card";
import { Card } from "@/components/ui/card";
import { useImposterStore } from "@/store/imposter-store";

export default function PlayPage() {
  const router = useRouter();
  const activeRound = useImposterStore((state) => state.activeRound);
  const advanceReveal = useImposterStore((state) => state.advanceReveal);
  const [revealedIndex, setRevealedIndex] = useState<number | null>(null);

  useEffect(() => {
    if (!activeRound) {
      router.replace("/setup");
      return;
    }

    if (activeRound.isComplete) {
      router.replace("/round-start");
    }
  }, [activeRound, router]);

  if (!activeRound || activeRound.isComplete) {
    return (
      <HydratedView>
        <AppShell title="Play" subtitle="Preparing the round...">
          <Card>
            <p className="text-sm text-zinc-600 dark:text-zinc-300">Loading round...</p>
          </Card>
        </AppShell>
      </HydratedView>
    );
  }

  const assignment = activeRound.assignments[activeRound.currentRevealIndex];
  const isRevealed = revealedIndex === activeRound.currentRevealIndex;

  if (!assignment) {
    return null;
  }

  return (
    <HydratedView>
      <AppShell title="Pass and Reveal" subtitle={`Player ${activeRound.currentRevealIndex + 1} of ${activeRound.assignments.length}`}>
        {!isRevealed ? (
          <PassDeviceScreen
            playerName={assignment.playerName}
            onReveal={() => setRevealedIndex(activeRound.currentRevealIndex)}
          />
        ) : (
          <RevealCard
            isImposter={assignment.isImposter}
            secretWord={activeRound.secretWord}
            onContinue={() => {
              setRevealedIndex(null);
              advanceReveal();
            }}
          />
        )}
      </AppShell>
    </HydratedView>
  );
}





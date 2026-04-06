"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AppShell } from "@/components/app-shell";
import { HydratedView } from "@/components/hydrated-view";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useImposterStore } from "@/store/imposter-store";

export default function RoundStartPage() {
  const router = useRouter();
  const activeRound = useImposterStore((state) => state.activeRound);
  const [showAnswer, setShowAnswer] = useState(false);

  useEffect(() => {
    if (!activeRound) {
      router.replace("/setup");
      return;
    }

    if (!activeRound.isComplete) {
      router.replace("/play");
    }
  }, [activeRound, router]);

  if (!activeRound || !activeRound.isComplete) {
    return (
      <HydratedView>
        <AppShell title="Round Start" subtitle="Preparing game start...">
          <Card>
            <p className="text-sm text-zinc-600 dark:text-zinc-300">Loading round...</p>
          </Card>
        </AppShell>
      </HydratedView>
    );
  }

  const starterPlayerName = activeRound.assignments[0]?.playerName ?? "Player 1";

  return (
    <HydratedView>
      <AppShell
        title="Game Starts Now"
        subtitle={`All roles are assigned. ${starterPlayerName} should start. Have a nice game!`}
      >
        <Card className="space-y-4">
          <p className="text-center text-lg font-semibold text-zinc-900 dark:text-zinc-50">
            {starterPlayerName} starts the discussion.
          </p>

          <div className="grid gap-2">
            <Button
              fullWidth
              variant="secondary"
              onClick={() => setShowAnswer((value) => !value)}
              aria-expanded={showAnswer}
            >
              {showAnswer ? "Hide answer" : "Reveal answer (host only)"}
            </Button>

            <Button fullWidth onClick={() => router.push("/round-end")}>End Game</Button>
          </div>

          {showAnswer ? (
            <p className="rounded-lg bg-zinc-100 p-3 text-center text-sm font-semibold text-zinc-800 dark:bg-zinc-800 dark:text-zinc-100">
              Secret word: {activeRound.secretWord}
            </p>
          ) : null}
        </Card>
      </AppShell>
    </HydratedView>
  );
}


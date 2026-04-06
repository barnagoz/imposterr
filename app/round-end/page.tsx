"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { HydratedView } from "@/components/hydrated-view";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useImposterStore } from "@/store/imposter-store";

export default function RoundEndPage() {
  const router = useRouter();
  const activeRound = useImposterStore((state) => state.activeRound);
  const startNewRoundWithSameSettings = useImposterStore((state) => state.startNewRoundWithSameSettings);
  const clearRound = useImposterStore((state) => state.clearRound);
  const [showAnswer, setShowAnswer] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const answer = activeRound ? activeRound.secretWord : null;

  return (
    <HydratedView>
      <AppShell
        title="Game End"
        subtitle="Nice game. Start a new round, change settings, or manage your word sets."
      >
        <Card className="space-y-4">
          <p className="text-sm text-zinc-600 dark:text-zinc-300">
            You can now reset for another round.
          </p>

          <div className="grid gap-2">
            <Button
              fullWidth
              onClick={() => {
                const result = startNewRoundWithSameSettings();
                if (!result.ok) {
                  setError(result.error ?? "Could not create a new round");
                  return;
                }

                setError(null);
                router.push("/play");
              }}
            >
              Start New Round with Same Settings
            </Button>

            <Button
              fullWidth
              variant="secondary"
              onClick={() => {
                clearRound();
                router.push("/setup");
              }}
            >
              Change Settings
            </Button>

            <Link href="/words" className="block">
              <Button fullWidth variant="secondary">
                Manage Word Sets
              </Button>
            </Link>
          </div>

          <div className="space-y-2 border-t border-zinc-200 pt-4 dark:border-zinc-800">
            <Button
              fullWidth
              variant="secondary"
              onClick={() => setShowAnswer((value) => !value)}
              aria-expanded={showAnswer}
            >
              {showAnswer ? "Hide answer" : "Host only: Reveal answer"}
            </Button>
            {showAnswer ? (
              <p className="rounded-lg bg-zinc-100 p-3 text-center text-sm font-semibold text-zinc-800 dark:bg-zinc-800 dark:text-zinc-100">
                Secret word: {answer ?? "Unavailable"}
              </p>
            ) : null}
          </div>

          {error ? <p className="text-sm text-rose-600">{error}</p> : null}
        </Card>
      </AppShell>
    </HydratedView>
  );
}


"use client";

import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { HydratedView } from "@/components/hydrated-view";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useImposterStore } from "@/store/imposter-store";

export default function Home() {
  const lastSetup = useImposterStore((state) => state.lastSetup);
  const activeRound = useImposterStore((state) => state.activeRound);
  const resetBrokenState = useImposterStore((state) => state.resetBrokenState);

  return (
    <HydratedView>
      <AppShell
        title="Imposterr"
        subtitle="A local pass-and-play game. Set players, choose imposters, then reveal roles privately one by one."
      >
        <Card className="space-y-3">
          <p className="text-sm text-zinc-600 dark:text-zinc-300">
            One phone, one round, zero accounts. The host sets up names and a word set, then each
            player secretly reveals their role.
          </p>
          <div className="grid gap-2">
            <Link href="/setup" className="block">
              <Button fullWidth>Start Game</Button>
            </Link>
            <Link href="/words" className="block">
              <Button fullWidth variant="secondary">
                Manage Word Sets
              </Button>
            </Link>
            {activeRound ? (
              <Link href="/play" className="block">
                <Button fullWidth variant="secondary">
                  Resume Active Round
                </Button>
              </Link>
            ) : null}
            {!activeRound && lastSetup ? (
              <Link href="/setup" className="block">
                <Button fullWidth variant="secondary">
                  Resume Last Game Setup
                </Button>
              </Link>
            ) : null}
            <Button
              fullWidth
              type="button"
              variant="secondary"
              onClick={() => {
                const confirmed = window.confirm("Reset all saved game data on this device?");
                if (confirmed) {
                  resetBrokenState();
                }
              }}
            >
              Reset Local Data
            </Button>
          </div>
        </Card>
      </AppShell>
    </HydratedView>
  );
}

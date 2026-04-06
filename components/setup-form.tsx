"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { TextInput } from "@/components/ui/text-input";
import { PlayerListEditor } from "@/components/player-list-editor";
import { normalizePlayerName } from "@/lib/words";
import { gameConfigSchema } from "@/lib/validation";
import type { LastSetup, WordSet } from "@/types/game";

type SetupFormProps = {
  wordSets: WordSet[];
  defaultValue: LastSetup;
  onStart: (setup: LastSetup) => { ok: boolean; error?: string };
};

function getValidationError(setup: LastSetup, wordSets: WordSet[]): string | null {
  const players = setup.players.map((name, index) => ({
    id: `p-${index + 1}`,
    name: normalizePlayerName(name),
  }));

  const parsed = gameConfigSchema.safeParse({
    players,
    imposterCount: setup.imposterCount,
    wordSetId: setup.wordSetId,
  });

  if (!parsed.success) {
    return parsed.error.issues[0]?.message ?? "Setup is invalid";
  }

  const selectedWordSet = wordSets.find((set) => set.id === setup.wordSetId);
  if (!selectedWordSet || selectedWordSet.words.length < 1) {
    return "Choose a valid word set with words";
  }

  return null;
}

export function SetupForm({ wordSets, defaultValue, onStart }: SetupFormProps) {
  const [setup, setSetup] = useState<LastSetup>(defaultValue);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const validationError = useMemo(() => getValidationError(setup, wordSets), [setup, wordSets]);

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (validationError) {
      setSubmitError(validationError);
      return;
    }

    const normalizedSetup: LastSetup = {
      ...setup,
      players: setup.players.map(normalizePlayerName),
    };

    const result = onStart(normalizedSetup);
    if (!result.ok) {
      setSubmitError(result.error ?? "Could not start game");
      return;
    }

    setSubmitError(null);
  }

  return (
    <Card>
      <form className="space-y-4" onSubmit={submit}>
        <fieldset className="space-y-2">
          <legend className="text-sm font-semibold">Players</legend>
          <PlayerListEditor
            players={setup.players}
            onChange={(players) => setSetup((current) => ({ ...current, players }))}
          />
        </fieldset>

        <div className="space-y-1">
          <label htmlFor="imposter-count" className="text-sm font-semibold">
            Number of imposters
          </label>
          <TextInput
            id="imposter-count"
            type="number"
            min={1}
            max={Math.max(1, setup.players.length - 1)}
            value={setup.imposterCount}
            onChange={(event) =>
              setSetup((current) => ({
                ...current,
                imposterCount: Number(event.target.value) || 0,
              }))
            }
          />
        </div>

        <div className="space-y-1">
          <label htmlFor="word-set-select" className="text-sm font-semibold">
            Word set
          </label>
          <select
            id="word-set-select"
            className="min-h-12 w-full rounded-xl border border-zinc-300 bg-white px-3 py-2 text-base text-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
            value={setup.wordSetId}
            onChange={(event) =>
              setSetup((current) => ({
                ...current,
                wordSetId: event.target.value,
              }))
            }
          >
            {wordSets.map((set) => (
              <option key={set.id} value={set.id}>
                {set.name} ({set.words.length})
              </option>
            ))}
          </select>
        </div>

        {validationError ? (
          <p className="text-sm text-amber-700 dark:text-amber-300">{validationError}</p>
        ) : null}

        {submitError ? <p className="text-sm text-rose-600">{submitError}</p> : null}

        <Button type="submit" fullWidth disabled={Boolean(validationError)}>
          Start Game
        </Button>
      </form>
    </Card>
  );
}

export { getValidationError as validateSetupForm };





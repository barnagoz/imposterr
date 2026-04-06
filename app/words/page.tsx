"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { HydratedView } from "@/components/hydrated-view";
import { WordSetForm } from "@/components/word-set-form";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useImposterStore } from "@/store/imposter-store";

export default function WordsPage() {
  const wordSets = useImposterStore((state) => state.wordSets);
  const createWordSet = useImposterStore((state) => state.createWordSet);
  const updateWordSet = useImposterStore((state) => state.updateWordSet);
  const deleteWordSet = useImposterStore((state) => state.deleteWordSet);
  const duplicateWordSet = useImposterStore((state) => state.duplicateWordSet);

  const [editingId, setEditingId] = useState<string | null>(null);

  const editingSet = useMemo(
    () => wordSets.find((wordSet) => wordSet.id === editingId) ?? null,
    [wordSets, editingId],
  );

  return (
    <HydratedView>
      <AppShell title="Word Sets" subtitle="Create and manage your custom sets used in each round.">
        <div className="space-y-4">
          <WordSetForm submitLabel="Create word set" onSubmit={createWordSet} />

          {wordSets.length === 0 ? (
            <Card>
              <p className="text-sm text-zinc-600 dark:text-zinc-300">No sets yet. Add your first set.</p>
            </Card>
          ) : (
            wordSets.map((wordSet) => (
              <Card key={wordSet.id} className="space-y-3">
                {editingSet?.id === wordSet.id ? (
                  <WordSetForm
                    initialValue={wordSet}
                    submitLabel="Save changes"
                    onCancel={() => setEditingId(null)}
                    onSubmit={(input) => {
                      const result = updateWordSet(wordSet.id, input);
                      if (result.ok) {
                        setEditingId(null);
                      }
                      return result;
                    }}
                  />
                ) : (
                  <>
                    <div className="space-y-1">
                      <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">{wordSet.name}</h2>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400">
                        {wordSet.words.length} words
                      </p>
                    </div>
                    <p className="text-sm text-zinc-600 dark:text-zinc-300">
                      {wordSet.words.slice(0, 8).join(", ")}
                      {wordSet.words.length > 8 ? "..." : ""}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <Button type="button" variant="secondary" onClick={() => setEditingId(wordSet.id)}>
                        Edit
                      </Button>
                      <Button type="button" variant="secondary" onClick={() => duplicateWordSet(wordSet.id)}>
                        Duplicate
                      </Button>
                      <Button
                        type="button"
                        variant="danger"
                        onClick={() => {
                          const confirmed = window.confirm(
                            `Delete \"${wordSet.name}\"? This cannot be undone.`,
                          );
                          if (confirmed) {
                            deleteWordSet(wordSet.id);
                          }
                        }}
                      >
                        Delete
                      </Button>
                    </div>
                  </>
                )}
              </Card>
            ))
          )}

          <div className="flex gap-2">
            <Link href="/" className="block flex-1">
              <Button fullWidth variant="secondary">
                Back Home
              </Button>
            </Link>
            <Link href="/setup" className="block flex-1">
              <Button fullWidth>Go to Setup</Button>
            </Link>
          </div>
        </div>
      </AppShell>
    </HydratedView>
  );
}


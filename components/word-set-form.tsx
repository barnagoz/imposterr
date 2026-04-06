"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { TextArea, TextInput } from "@/components/ui/text-input";
import type { WordSet } from "@/types/game";

type WordSetFormProps = {
  initialValue?: WordSet;
  onSubmit: (input: { name: string; wordsInput: string }) => { ok: boolean; error?: string };
  onCancel?: () => void;
  submitLabel: string;
};

export function WordSetForm({ initialValue, onSubmit, onCancel, submitLabel }: WordSetFormProps) {
  const [name, setName] = useState(initialValue?.name ?? "");
  const [wordsInput, setWordsInput] = useState(initialValue?.words.join("\n") ?? "");
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = onSubmit({ name, wordsInput });

    if (!result.ok) {
      setError(result.error ?? "Could not save word set");
      return;
    }

    setError(null);

    if (!initialValue) {
      setName("");
      setWordsInput("");
    }
  }

  return (
    <Card>
      <form className="space-y-4" onSubmit={handleSubmit}>
        <div className="space-y-1">
          <label htmlFor="word-set-name" className="text-sm font-medium">
            Set name
          </label>
          <TextInput
            id="word-set-name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Movies, Animals, Countries..."
            required
          />
        </div>

        <div className="space-y-1">
          <label htmlFor="word-set-words" className="text-sm font-medium">
            Words
          </label>
          <TextArea
            id="word-set-words"
            rows={8}
            value={wordsInput}
            onChange={(event) => setWordsInput(event.target.value)}
            placeholder="One per line or comma-separated"
            required
          />
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Add at least 3 unique words. Duplicates and blanks are removed.
          </p>
        </div>

        {error ? <p className="text-sm text-rose-600">{error}</p> : null}

        <div className="flex flex-wrap gap-2">
          <Button type="submit">{submitLabel}</Button>
          {onCancel ? (
            <Button type="button" variant="secondary" onClick={onCancel}>
              Cancel
            </Button>
          ) : null}
        </div>
      </form>
    </Card>
  );
}


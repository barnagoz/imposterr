"use client";

import { Button } from "@/components/ui/button";
import { TextInput } from "@/components/ui/text-input";

type PlayerListEditorProps = {
  players: string[];
  onChange: (players: string[]) => void;
};

export function PlayerListEditor({ players, onChange }: PlayerListEditorProps) {
  function updatePlayer(index: number, value: string) {
    const next = [...players];
    next[index] = value;
    onChange(next);
  }

  function removePlayer(index: number) {
    onChange(players.filter((_, playerIndex) => playerIndex !== index));
  }

  function addPlayer() {
    onChange([...players, `Player ${players.length + 1}`]);
  }

  return (
    <div className="space-y-3">
      {players.map((player, index) => (
        <div key={`player-row-${index + 1}`} className="flex items-center gap-2">
          <label htmlFor={`player-${index + 1}`} className="sr-only">
            Player {index + 1} name
          </label>
          <TextInput
            id={`player-${index + 1}`}
            value={player}
            onChange={(event) => updatePlayer(index, event.target.value)}
            placeholder={`Player ${index + 1}`}
          />
          <Button
            type="button"
            variant="secondary"
            onClick={() => removePlayer(index)}
            disabled={players.length <= 3}
            aria-label={`Remove player ${index + 1}`}
            className="px-3"
          >
            Remove
          </Button>
        </div>
      ))}
      <Button type="button" variant="secondary" onClick={addPlayer}>
        Add player
      </Button>
    </div>
  );
}


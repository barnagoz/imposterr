import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { SetupForm } from "@/components/setup-form";
import type { LastSetup, WordSet } from "@/types/game";

const wordSets: WordSet[] = [
  {
    id: "set-1",
    name: "Default",
    words: ["Moon", "Forest", "Bridge"],
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
  },
];

const defaultValue: LastSetup = {
  players: ["Anna", "Ben", "Cara"],
  imposterCount: 1,
  wordSetId: "set-1",
};

describe("SetupForm", () => {
  it("disables start button when setup becomes invalid", () => {
    render(<SetupForm wordSets={wordSets} defaultValue={defaultValue} onStart={() => ({ ok: true })} />);

    const startButton = screen.getByRole("button", { name: /start game/i });
    expect(startButton).toBeEnabled();

    const imposterInput = screen.getByLabelText(/number of imposters/i);
    fireEvent.change(imposterInput, { target: { value: "3" } });

    expect(startButton).toBeDisabled();
    expect(screen.getByText(/imposters must be fewer than players/i)).toBeInTheDocument();
  });

  it("submits normalized player names when valid", () => {
    const onStart = vi.fn(() => ({ ok: true }));

    render(<SetupForm wordSets={wordSets} defaultValue={defaultValue} onStart={onStart} />);

    fireEvent.change(screen.getByLabelText(/player 1 name/i), { target: { value: "  Anna   " } });
    fireEvent.click(screen.getByRole("button", { name: /start game/i }));

    expect(onStart).toHaveBeenCalledWith({
      players: ["Anna", "Ben", "Cara"],
      imposterCount: 1,
      wordSetId: "set-1",
    });
  });
});





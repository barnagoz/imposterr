import type { LastSetup, WordSet } from "@/types/game";

export const defaultWordSet: WordSet = {
  id: "default-everyday",
  name: "Everyday Things",
  words: [
    "Coffee",
    "Backpack",
    "Elevator",
    "Library",
    "Notebook",
    "Pencil",
    "Headphones",
    "Candle",
  ],
  createdAt: "2026-01-01T00:00:00.000Z",
  updatedAt: "2026-01-01T00:00:00.000Z",
};

export const defaultLastSetup: LastSetup = {
  players: ["Player 1", "Player 2", "Player 3"],
  imposterCount: 1,
  wordSetId: defaultWordSet.id,
};




import { describe, expect, it } from "vitest";
import { parsePlayersFromNames } from "@/lib/validation";

describe("player validation", () => {
  it("requires at least 3 players", () => {
    expect(() => parsePlayersFromNames(["A", "B"]))
      .toThrowError(/At least 3 players/i);
  });

  it("enforces non-empty unique names after trim and case normalization", () => {
    expect(() => parsePlayersFromNames([" Anna ", "anna", "Ben "]))
      .toThrowError(/unique/i);

    expect(() => parsePlayersFromNames(["Anna", " ", "Ben"]))
      .toThrowError(/required/i);
  });

  it("returns normalized names when valid", () => {
    const players = parsePlayersFromNames(["  Anna ", "Ben", " Cara  "]);
    expect(players.map((player) => player.name)).toEqual(["Anna", "Ben", "Cara"]);
  });
});


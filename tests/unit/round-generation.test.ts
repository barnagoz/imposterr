import { describe, expect, it } from "vitest";
import { generateRound } from "@/lib/game";

describe("generateRound", () => {
  it("creates a complete round payload with config, word, and assignments", () => {
    const randomValues = [0.2, 0.6, 0.1, 0.8, 0.4];
    let index = 0;
    const random = () => randomValues[index++] ?? 0;

    const round = generateRound(
      {
        players: [
          { id: "p1", name: "Anna" },
          { id: "p2", name: "Ben" },
          { id: "p3", name: "Cara" },
        ],
        imposterCount: 1,
        wordSetId: "set-1",
      },
      ["Moon", "Forest", "Bridge"],
      random,
    );

    expect(round.id).toMatch(/^round_/);
    expect(round.secretWord).toBe("Moon");
    expect(round.assignments).toHaveLength(3);
    expect(round.assignments.filter((a) => a.isImposter)).toHaveLength(1);
    expect(round.assignments.map((assignment) => assignment.playerName)).not.toEqual([
      "Anna",
      "Ben",
      "Cara",
    ]);
    expect(round.currentRevealIndex).toBe(0);
    expect(round.isComplete).toBe(false);
  });

  it("throws when word list is empty", () => {
    expect(() =>
      generateRound(
        {
          players: [
            { id: "p1", name: "Anna" },
            { id: "p2", name: "Ben" },
            { id: "p3", name: "Cara" },
          ],
          imposterCount: 1,
          wordSetId: "set-1",
        },
        [],
      ),
    ).toThrowError(/no valid words/i);
  });
});




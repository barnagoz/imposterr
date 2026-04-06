import { describe, expect, it } from "vitest";
import { createAssignments } from "@/lib/game";

const players = [
  { id: "p1", name: "A" },
  { id: "p2", name: "B" },
  { id: "p3", name: "C" },
  { id: "p4", name: "D" },
];

describe("createAssignments", () => {
  it("assigns exactly the requested number of imposters", () => {
    const sequence = [0.75, 0.5, 0.25, 0.0];
    let index = 0;
    const random = () => sequence[index++] ?? 0;

    const assignments = createAssignments(
      {
        players,
        imposterCount: 2,
        wordSetId: "set1",
      },
      random,
    );

    expect(assignments).toHaveLength(players.length);
    expect(assignments.filter((a) => a.isImposter)).toHaveLength(2);
  });
});




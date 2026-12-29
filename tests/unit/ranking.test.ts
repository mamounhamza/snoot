import { describe, expect, it } from "vitest";
import {
  comparisonsNeeded, contradicts, emptyGroups, flattenGroups, formatScore, insertAt, moveAbove, replay,
  REACTIONS, SCORE_RANGE, scoreAt, votesFrom, type Choice,
} from "@/domain/ranking";

/** Answer every comparison the way someone with a fixed true order would. */
function insertHonestly(group: number[], value: number) {
  const choices: Choice[] = [];
  for (;;) {
    const step = replay(group.length, choices);
    if (step.status === "placed") return { list: insertAt(group, value, step.index), asked: choices.length };
    choices.push(value < group[step.opponentIndex] ? "newcomer" : "opponent");
  }
}

describe("binary insertion", () => {
  it("places into an empty group without asking anything", () => {
    expect(replay(0, [])).toEqual({ status: "placed", index: 0, asked: 0 });
  });

  it("asks once for a group of one", () => {
    expect(replay(1, [])).toMatchObject({ status: "comparing", opponentIndex: 0, mostLeft: 1 });
    expect(replay(1, ["newcomer"])).toMatchObject({ status: "placed", index: 0 });
    expect(replay(1, ["opponent"])).toMatchObject({ status: "placed", index: 1 });
  });

  it.each([2, 3, 4, 7, 8])("finds every possible place in a group of %i", (size) => {
    const group = Array.from({ length: size }, (_, i) => i * 2);
    for (let value = -1; value <= size * 2; value += 2) {
      const { list, asked } = insertHonestly(group, value);
      expect(list).toEqual([...group, value].sort((a, b) => a - b));
      expect(asked).toBeLessThanOrEqual(comparisonsNeeded(size));
    }
  });

  it("needs at most 10 comparisons for a group of 1,000", () => {
    const group = Array.from({ length: 1000 }, (_, i) => i * 2);
    expect(comparisonsNeeded(1000)).toBe(10);
    for (const value of [-1, 1, 999, 1001, 1999]) {
      const { list, asked } = insertHonestly(group, value);
      expect(list).toEqual([...group, value].sort((a, b) => a - b));
      expect(asked).toBeLessThanOrEqual(10);
    }
  });

  it("puts a tie directly below the compared item and stops", () => {
    expect(replay(5, ["tie"])).toEqual({ status: "placed", index: 3, asked: 1 });
    expect(replay(5, ["newcomer", "tie"])).toEqual({ status: "placed", index: 2, asked: 2 });
  });

  it("goes back exactly one question when the last answer is dropped", () => {
    const before = replay(9, ["newcomer"]);
    expect(replay(9, ["newcomer", "opponent"].slice(0, -1) as Choice[])).toEqual(before);
  });

  it("rejects answers after the place is found", () => {
    expect(() => replay(1, ["newcomer", "newcomer"])).toThrow();
    expect(() => replay(5, ["tie", "newcomer"])).toThrow();
  });
});

describe("scores", () => {
  it.each(REACTIONS)("starts %s at its highest score and stays in range", (reaction) => {
    const { high, low } = SCORE_RANGE[reaction];
    for (const size of [1, 2, 10, 500]) {
      const scores = Array.from({ length: size }, (_, i) => scoreAt(reaction, i, size));
      expect(scores[0]).toBe(high);
      for (const score of scores) {
        expect(Number(formatScore(score))).toBeLessThanOrEqual(high);
        expect(Number(formatScore(score))).toBeGreaterThanOrEqual(low);
      }
      expect(scores).toEqual([...scores].sort((a, b) => b - a));
    }
  });

  it("follows the formula", () => {
    expect([0, 1, 2].map((i) => formatScore(scoreAt("loved", i, 3)))).toEqual(["10.0", "9.0", "8.0"]);
    expect(formatScore(scoreAt("fine", 1, 2))).toBe("5.5");
    expect(formatScore(scoreAt("disliked", 1, 2))).toBe("1.9");
  });

  it("never lets a lower group outscore a higher one", () => {
    const groups = { loved: ["a", "b", "c"], fine: ["d", "e"], disliked: ["f"] };
    const list = flattenGroups(groups);
    expect(list.map((entry) => entry.id)).toEqual(["a", "b", "c", "d", "e", "f"]);
    expect(list.map((entry) => entry.rank)).toEqual([1, 2, 3, 4, 5, 6]);
    for (let i = 1; i < list.length; i++) expect(list[i].score).toBeLessThan(list[i - 1].score);
  });
});

describe("votes from a ranking", () => {
  it("keeps only pairs that were shown", () => {
    // The first question is about "c" (the middle), the second about "b".
    expect(votesFrom("new", ["a", "b", "c", "d"], ["newcomer", "opponent"])).toEqual([
      { winnerId: "new", loserId: "c" },
      { winnerId: "b", loserId: "new" },
    ]);
  });

  it("saves no vote for a tie", () => {
    expect(votesFrom("new", ["a"], ["tie"])).toEqual([]);
    expect(votesFrom("new", ["a", "b", "c"], ["newcomer", "tie"])).toHaveLength(1);
  });
});

describe("making the list agree with a vote", () => {
  const groups = { ...emptyGroups(), loved: ["a", "b", "c"], fine: ["d"] };

  it("moves the winner directly above the loser", () => {
    expect(contradicts(groups, { winnerId: "c", loserId: "a" })).toBe(true);
    expect(moveAbove(groups, { winnerId: "c", loserId: "a" }).loved).toEqual(["c", "a", "b"]);
  });

  it("moves the winner into the loser's group", () => {
    expect(moveAbove(groups, { winnerId: "d", loserId: "b" })).toEqual({ loved: ["a", "d", "b", "c"], fine: [], disliked: [] });
  });

  it("changes nothing when they already agree or one is unranked", () => {
    expect(moveAbove(groups, { winnerId: "a", loserId: "c" })).toBe(groups);
    expect(moveAbove(groups, { winnerId: "x", loserId: "a" })).toBe(groups);
  });
});

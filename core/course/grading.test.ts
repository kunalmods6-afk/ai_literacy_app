import { describe, expect, it } from "vitest";
import { check, round, scene } from "./author";
import {
  neuronAgreement,
  neuronFires,
  neuronSolvable,
  pixelNumbers,
  scoreBuild,
  scoreMatch,
  scoreRounds,
  scoreScenario,
  scoreSort,
  scoreSpot,
} from "./grading";
import { mergeCourseProgress, parseCourseProgress, recordLesson } from "./progress";
import { bestMove, emptyBoard, winner, type Board } from "./tictactoe";
import type { BuildActivity, NeuronSim, SortActivity, SpotActivity } from "./types";

describe("author helpers", () => {
  it("makes the first answer the only right one", () => {
    const q = check("Q?", "hint", ["Yes", "good"], ["No", "bad"], ["Maybe", "meh"]);
    expect(q.options.filter((o) => o.correct).map((o) => o.text)).toEqual(["Yes"]);
    expect(new Set(q.options.map((o) => o.id)).size).toBe(3);
  });
});

describe("scoring", () => {
  const sort: SortActivity = {
    kind: "sort",
    prompt: "",
    bins: [{ id: "a", label: "A", emoji: "" }, { id: "b", label: "B", emoji: "" }],
    items: [
      { id: "1", emoji: "", text: "", bin: "a", why: "x" },
      { id: "2", emoji: "", text: "", bin: "b", why: "x" },
    ],
  };
  it("scores sort, match, rounds, spot and scenario", () => {
    expect(scoreSort(sort, { "1": "a", "2": "a" })).toEqual({ correct: 1, total: 2 });
    expect(
      scoreMatch(
        { kind: "match", prompt: "", pairs: [{ id: "p", emoji: "", left: "", right: "r1", why: "" }, { id: "q", emoji: "", left: "", right: "r2", why: "" }] },
        { p: "p", q: "p" },
      ),
    ).toEqual({ correct: 1, total: 2 });
    const r = [round("r", "", "", check("?", "", ["right", "."], ["wrong", "."]))];
    expect(scoreRounds(r, { r: "a" })).toEqual({ correct: 1, total: 1 });
    expect(scoreRounds(r, { r: "b" })).toEqual({ correct: 0, total: 1 });
    const spot: SpotActivity = { kind: "spot", prompt: "", rounds: [{ id: "s", emoji: "", title: "", parts: [{ text: "a" }, { text: "b", wrong: true }], explain: "" }] };
    expect(scoreSpot(spot, { s: 1 })).toEqual({ correct: 1, total: 1 });
    expect(scoreSpot(spot, { s: 0 })).toEqual({ correct: 0, total: 1 });
    const sc = { kind: "scenario" as const, prompt: "", scenes: [scene("x", "", "", "", ["best", "."], ["meh", "."])] };
    expect(scoreScenario(sc, { x: "a" }).correct).toBe(1);
  });

  it("rates build choices", () => {
    const b: BuildActivity = {
      kind: "build",
      prompt: "",
      title: "",
      slots: [
        { id: "s1", label: "", options: [{ id: "good", emoji: "", text: "", points: 2, note: "" }, { id: "bad", emoji: "", text: "", points: 0, note: "" }] },
        { id: "s2", label: "", options: [{ id: "good", emoji: "", text: "", points: 2, note: "" }, { id: "ok", emoji: "", text: "", points: 1, note: "" }] },
      ],
    };
    expect(scoreBuild(b, { s1: "good", s2: "good" }).level).toBe("strong");
    expect(scoreBuild(b, { s1: "good", s2: "ok" })).toEqual({ points: 3, max: 4, level: "good" });
    expect(scoreBuild(b, { s1: "bad", s2: "ok" }).level).toBe("rethink");
  });
});

describe("neuron", () => {
  const sim: NeuronSim = {
    type: "neuron",
    question: "",
    inputs: [{ id: "sun", label: "", emoji: "" }, { id: "hw", label: "", emoji: "" }],
    weights: { sun: 0, hw: 0 },
    threshold: 2,
    examples: [
      { id: "both", on: ["sun", "hw"], want: true, label: "" },
      { id: "sun", on: ["sun"], want: false, label: "" },
      { id: "none", on: [], want: false, label: "" },
    ],
  };
  it("fires when the weights reach the threshold", () => {
    expect(neuronFires({ sun: 1, hw: 1 }, 2, ["sun", "hw"])).toBe(true);
    expect(neuronFires({ sun: 1, hw: 1 }, 2, ["sun"])).toBe(false);
    expect(neuronAgreement(sim, { sun: 1, hw: 1 })).toEqual({ correct: 3, total: 3 });
    expect(neuronSolvable(sim)).toBe(true);
  });
  it("knows when no weights can work", () => {
    // "Exactly one input on" (XOR) can't be done by one neuron.
    const xor: NeuronSim = {
      ...sim,
      threshold: 1,
      examples: [
        { id: "a", on: ["sun"], want: true, label: "" },
        { id: "b", on: ["hw"], want: true, label: "" },
        { id: "c", on: ["sun", "hw"], want: false, label: "" },
        { id: "d", on: [], want: false, label: "" },
      ],
    };
    expect(neuronSolvable(xor)).toBe(false);
  });
  it("turns pixel rows into numbers", () => {
    expect(pixelNumbers(["10", "01"])).toEqual([[1, 0], [0, 1]]);
  });
});

describe("tic-tac-toe", () => {
  it("spots winners and draws", () => {
    expect(winner(["X", "X", "X", null, null, null, null, null, null])).toBe("X");
    expect(winner(["X", "O", "X", "X", "O", "O", "O", "X", "X"])).toBe("draw");
    expect(winner(emptyBoard())).toBeNull();
  });
  it("takes a winning move and blocks a losing one", () => {
    const win: Board = ["O", "O", null, "X", "X", null, null, null, null];
    expect(bestMove(win, "O").move).toBe(2);
    const block: Board = ["X", "X", null, null, "O", null, null, null, null];
    expect(bestMove(block, "O").move).toBe(2);
  });
  it("never loses against every possible opponent", () => {
    // The student is X and moves first; try every possible line of play.
    function play(board: Board): void {
      const w = winner(board);
      if (w) {
        expect(w).not.toBe("X");
        return;
      }
      for (let i = 0; i < 9; i++) {
        if (board[i]) continue;
        const b = [...board];
        b[i] = "X";
        if (winner(b)) {
          expect(winner(b)).not.toBe("X");
          continue;
        }
        b[bestMove(b, "O").move] = "O";
        play(b);
      }
    }
    play(emptyBoard());
  });
});

describe("course progress", () => {
  it("keeps the best score and drops bad data", () => {
    let p = recordLesson({}, "2.1", 2, 3);
    p = recordLesson(p, "2.1", 1, 3);
    expect(p["2.1"]).toEqual([2, 3]);
    expect(parseCourseProgress(JSON.stringify({ "2.1": [2, 3], hack: [1, 1], "3.1": [5, 2], "3.2": "x" }))).toEqual({ "2.1": [2, 3] });
    expect(parseCourseProgress("not json")).toEqual({});
    expect(mergeCourseProgress({ "2.1": [1, 3] }, { "2.1": [3, 3], "2.2": [1, 4] })).toEqual({ "2.1": [3, 3], "2.2": [1, 4] });
  });

  it("compares by percentage when the number of questions has changed", () => {
    // Passed with 9 of 10. The check now has 13 questions, and a retake goes worse.
    expect(recordLesson({ "2.q": [9, 10] }, "2.q", 9, 13)["2.q"]).toEqual([9, 10]);
    expect(recordLesson({ "2.q": [9, 10] }, "2.q", 13, 13)["2.q"]).toEqual([13, 13]);
    expect(mergeCourseProgress({ "2.q": [9, 10] }, { "2.q": [10, 13] })["2.q"]).toEqual([9, 10]);
  });
});

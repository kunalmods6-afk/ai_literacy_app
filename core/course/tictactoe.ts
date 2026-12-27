// Tic-tac-toe with a computer player that "thinks ahead": it tries every possible future game
// (an algorithm called minimax) and picks the move that turns out best. Used in Lesson 14.3.
// Plain TypeScript, tested in tictactoe.test.ts.

export type Cell = "X" | "O" | null;
export type Board = Cell[]; // 9 cells, left to right, top to bottom

const LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];

export function emptyBoard(): Board {
  return Array(9).fill(null);
}

export function winner(board: Board): "X" | "O" | "draw" | null {
  for (const [a, b, c] of LINES) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) return board[a];
  }
  return board.every((c) => c !== null) ? "draw" : null;
}

/** The winning line's cells, for highlighting. */
export function winningLine(board: Board): number[] | null {
  for (const line of LINES) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) return line;
  }
  return null;
}

function other(p: "X" | "O"): "X" | "O" {
  return p === "X" ? "O" : "X";
}

/** Scores a board for `me`: +10 if I win (sooner is better), −10 if I lose, 0 for a draw. */
function minimax(board: Board, turn: "X" | "O", me: "X" | "O", depth: number, counter: { n: number }): number {
  counter.n++;
  const w = winner(board);
  if (w === me) return 10 - depth;
  if (w === other(me)) return depth - 10;
  if (w === "draw") return 0;
  let best = turn === me ? -Infinity : Infinity;
  for (let i = 0; i < 9; i++) {
    if (board[i]) continue;
    board[i] = turn;
    const s = minimax(board, other(turn), me, depth + 1, counter);
    board[i] = null;
    best = turn === me ? Math.max(best, s) : Math.min(best, s);
  }
  return best;
}

export interface MoveChoice {
  move: number;
  /** How many future boards the computer looked at to choose. */
  boardsChecked: number;
  /** Each open cell's score: positive means good for the computer. */
  scores: Record<number, number>;
}

/** The computer's best move for `player`. Ties go to the lowest-numbered cell, so it's predictable in tests. */
export function bestMove(board: Board, player: "X" | "O"): MoveChoice {
  const counter = { n: 0 };
  const scores: Record<number, number> = {};
  let move = -1;
  let best = -Infinity;
  const b = [...board];
  for (let i = 0; i < 9; i++) {
    if (b[i]) continue;
    b[i] = player;
    const s = minimax(b, other(player), player, 1, counter);
    b[i] = null;
    scores[i] = s;
    if (s > best) {
      best = s;
      move = i;
    }
  }
  return { move, boardsChecked: counter.n, scores };
}

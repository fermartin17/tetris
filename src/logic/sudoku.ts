import type { CellState, GameBoard } from '../types/sudoku';

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function isValid(board: (number | null)[][], row: number, col: number, num: number): boolean {
  if (board[row].includes(num)) return false;
  for (let r = 0; r < 9; r++) {
    if (board[r][col] === num) return false;
  }
  const br = Math.floor(row / 3) * 3;
  const bc = Math.floor(col / 3) * 3;
  for (let r = br; r < br + 3; r++) {
    for (let c = bc; c < bc + 3; c++) {
      if (board[r][c] === num) return false;
    }
  }
  return true;
}

function fill(board: (number | null)[][]): boolean {
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      if (board[r][c] === null) {
        for (const n of shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9])) {
          if (isValid(board, r, c, n)) {
            board[r][c] = n;
            if (fill(board)) return true;
            board[r][c] = null;
          }
        }
        return false;
      }
    }
  }
  return true;
}

export function generatePuzzle(clues: number): GameBoard {
  const solution: (number | null)[][] = Array.from({ length: 9 }, () => Array(9).fill(null));
  fill(solution);

  const count = Math.max(1, Math.min(81, clues));
  const revealed = new Set(
    shuffle(Array.from({ length: 81 }, (_, i) => i)).slice(0, count)
  );

  return solution.map((row, r) =>
    row.map((val, c): CellState => {
      const isInitial = revealed.has(r * 9 + c);
      return { value: isInitial ? val : null, isInitial };
    })
  );
}

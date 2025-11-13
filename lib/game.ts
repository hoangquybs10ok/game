export type Player = "X" | "O";
export type Cell = Player | null;
export type BoardState = Cell[];

export const initialBoard: BoardState = Array(9).fill(null);

export const lines = [
  [0,1,2],[3,4,5],[6,7,8], // rows
  [0,3,6],[1,4,7],[2,5,8], // cols
  [0,4,8],[2,4,6],         // diags
] as const;

export function calculateWinner(board: BoardState): { winner: Player | null; line: number[] | null } {
  for (const [a,b,c] of lines) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], line: [a,b,c] };
    }
  }
  return { winner: null, line: null };
}

export function isBoardFull(board: BoardState): boolean {
  return board.every(cell => cell !== null);
}
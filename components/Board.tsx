"use client";

import { useState } from "react";
import Square from "./Square";
import { BoardState, initialBoard, Player, calculateWinner, isBoardFull } from "@/lib/game";

export default function Board() {
  const [board, setBoard] = useState<BoardState>(initialBoard);
  const [xIsNext, setXIsNext] = useState(true);

  const { winner, line } = calculateWinner(board);
  console.log("Winner:", winner, "Line:", line); // Debug

  const nextPlayer: Player = xIsNext ? "X" : "O";
  const gameOver = Boolean(winner) || isBoardFull(board);

  const handleClick = (index: number) => {
    if (board[index] || gameOver) return;
    const next = [...board];
    next[index] = nextPlayer;
    setBoard(next);
    setXIsNext(!xIsNext);
  };

  const reset = () => {
    setBoard(initialBoard);
    setXIsNext(true);
  };

  return (
    <div className="space-y-4">
      {/* Thanh trạng thái */}
      <div className="flex items-center justify-between">
        <div className="text-sm text-slate-300">
          <span className="font-medium">Lượt:</span> {nextPlayer}
        </div>
        <button
          onClick={reset}
          className="px-3 py-2 rounded-md bg-slate-800 hover:bg-slate-700 border border-slate-700 text-sm"
        >
          Chơi lại
        </button>
      </div>

      {/* Bảng chơi */}
      <div className="grid grid-cols-3 gap-2">
        {board.map((value, i) => {
          const isWinningCell = line?.includes(i);
          return (
            <Square
              key={i}
              value={value}
              onClick={() => handleClick(i)}
              disabled={gameOver && !isWinningCell}
              highlight={isWinningCell}
            />
          );
        })}
      </div>

      {/* Kết quả */}
      <Status winner={winner} board={board} />
    </div>
  );
}

function Status({ winner, board }: { winner: Player | null; board: BoardState }) {
  const draw = !winner && board.every(c => c !== null);

  return (
    <div className="rounded-md border border-slate-700 bg-slate-900/40 p-3 text-sm">
      {winner ? (
        <p><span className="font-medium">Kết quả:</span> Người chơi {winner} thắng!</p>
      ) : draw ? (
        <p><span className="font-medium">Kết quả:</span> Hòa.</p>
      ) : (
        <p className="text-slate-400">Tiếp tục chọn ô để chơi.</p>
      )}
    </div>
  );
}
"use client";

import { useState, useEffect } from "react";

type Player = "X" | "O";
type Cell = Player | null;

export default function Page() {
  const [board, setBoard] = useState<Cell[]>(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);
  const [mode, setMode] = useState<"pvp" | "cpu" | null>(null);
  const [screen, setScreen] = useState<"start" | "game">("start");
  const [scoreX, setScoreX] = useState(0);
  const [scoreO, setScoreO] = useState(0);

  const winner = calculateWinner(board);
  const nextPlayer: Player = xIsNext ? "X" : "O";
  const gameOver = Boolean(winner) || board.every(c => c !== null);

  // Máy chơi (O)
  useEffect(() => {
    if (mode === "cpu" && !gameOver && !xIsNext) {
      const emptyIndices = board
        .map((v, i) => (v === null ? i : null))
        .filter(i => i !== null) as number[];
      if (emptyIndices.length > 0) {
        const randomIndex = emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
        const next = board.slice();
        next[randomIndex] = "O";
        setBoard(next);
        setXIsNext(true);
      }
    }
  }, [board, xIsNext, mode, gameOver]);

  // Cập nhật điểm
  useEffect(() => {
    if (winner === "X") setScoreX(s => s + 1);
    if (winner === "O") setScoreO(s => s + 1);
  }, [winner]);

  const handleClick = (index: number) => {
    if (board[index] || gameOver) return;
    if (mode === "cpu" && !xIsNext) return; // máy đang chơi
    const next = board.slice();
    next[index] = nextPlayer;
    setBoard(next);
    setXIsNext(!xIsNext);
  };

  const resetBoard = () => {
    setBoard(Array(9).fill(null));
    setXIsNext(true);
  };

  const resetScore = () => {
    setScoreX(0);
    setScoreO(0);
  };

  return (
    <main className="w-full max-w-lg p-6 mx-auto">
      {screen === "start" && (
        <div className="flex flex-col items-center gap-6 bg-white rounded-2xl shadow-xl p-8 border border-indigo-200">
          <h1 className="text-4xl font-extrabold text-indigo-700 drop-shadow-lg tracking-wide">
            🎮 Tic Tac Toe
          </h1>
          <p className="text-lg font-semibold">Chọn chế độ chơi:</p>
          <div className="flex gap-4">
            <button
              onClick={() => setMode("pvp")}
              className={`px-6 py-3 rounded-xl shadow transition flex items-center gap-2 ${
                mode === "pvp"
                  ? "bg-indigo-600 text-white"
                  : "bg-indigo-50 hover:bg-indigo-100 text-indigo-600"
              }`}
            >
              👥 <span>2 Người</span>
            </button>
            <button
              onClick={() => setMode("cpu")}
              className={`px-6 py-3 rounded-xl shadow transition flex items-center gap-2 ${
                mode === "cpu"
                  ? "bg-indigo-600 text-white"
                  : "bg-indigo-50 hover:bg-indigo-100 text-indigo-600"
              }`}
            >
              🤖 <span>Chơi với Máy</span>
            </button>
          </div>
          <button
            onClick={() => setScreen("game")}
            disabled={!mode}
            className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl shadow transition flex items-center gap-2 disabled:opacity-50"
          >
            ▶️ <span>Bắt đầu chơi</span>
          </button>
        </div>
      )}

      {screen === "game" && (
        <div className="flex flex-col items-center gap-6 bg-white rounded-2xl shadow-xl p-8 border border-indigo-200">
          {/* Điểm số */}
          <div className="flex justify-between w-full">
            <div className="flex items-center gap-2 bg-indigo-100 px-4 py-2 rounded-lg shadow text-lg font-semibold text-indigo-700">
              <span className="text-2xl">❌</span> X: {scoreX}
            </div>
            <div className="flex items-center gap-2 bg-indigo-100 px-4 py-2 rounded-lg shadow text-lg font-semibold text-indigo-700">
              <span className="text-2xl">⭕</span> O: {scoreO}
            </div>
          </div>

          {/* Bảng chơi */}
          <div className="grid grid-cols-3 gap-3 w-72">
            {board.map((value, i) => (
              <button
                key={i}
                onClick={() => handleClick(i)}
                disabled={gameOver}
                className="flex items-center justify-center h-20 w-20 rounded-lg border border-indigo-300 bg-indigo-50 hover:bg-indigo-100 transition text-3xl font-bold text-indigo-700"
              >
                {value}
              </button>
            ))}
          </div>

          {/* Trạng thái */}
          <p className="text-lg font-semibold text-indigo-700 h-6 text-center">
            {winner
              ? `Người chơi ${winner} thắng!`
              : gameOver
              ? "Hòa!"
              : `Lượt: ${nextPlayer}`}
          </p>

          {/* Nút điều khiển */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full">
            <button
              onClick={resetBoard}
              className="flex items-center justify-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg shadow transition"
            >
              🔄 <span>Chơi lại</span>
            </button>
            <button
              onClick={resetScore}
              className="flex items-center justify-center gap-2 px-4 py-2 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-lg shadow transition"
            >
              🧹 <span>Reset điểm</span>
            </button>
            <button
              onClick={() => {
                resetBoard();
                setScreen("start");
              }}
              className="flex items-center justify-center gap-2 px-4 py-2 bg-gray-400 hover:bg-gray-500 text-white font-semibold rounded-lg shadow transition"
            >
              🏠 <span>Trang chính</span>
            </button>
          </div>
        </div>
      )}
    </main>
  );
}

// Hàm tính người thắng
function calculateWinner(board: Cell[]): Player | null {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  for (const [a, b, c] of lines) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }
  return null;
}
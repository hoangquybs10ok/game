"use client";

type Props = {
  value: "X" | "O" | null;
  onClick: () => void;
  disabled?: boolean;
  highlight?: boolean;
};

export default function Square({ value, onClick, disabled, highlight }: Props) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`flex items-center justify-center h-20 w-20 rounded-lg border text-3xl font-bold
        transition duration-300 ease-in-out
        ${highlight
          ? "bg-green-300 border-green-500 text-green-800 hover:bg-green-400 hover:scale-110 animate-pulse"
          : "border-slate-700 bg-slate-900/40 text-slate-200 hover:bg-indigo-200 hover:scale-105"}`}
    >
      {value}
    </button>
  );
}
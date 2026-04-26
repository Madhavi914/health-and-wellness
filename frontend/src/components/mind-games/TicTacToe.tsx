import { useState } from "react";
import { Button } from "@/components/ui/button";

type Cell = "X" | "O" | null;

const WINNING = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6],
];

const TicTacToe = ({ onBack }: { onBack: () => void }) => {
  const [board, setBoard] = useState<Cell[]>(Array(9).fill(null));
  const [isX, setIsX] = useState(true);
  const [winner, setWinner] = useState<string | null>(null);

  const checkWinner = (b: Cell[]): string | null => {
    for (const [a, c, d] of WINNING) {
      if (b[a] && b[a] === b[c] && b[a] === b[d]) return b[a];
    }
    return b.every(Boolean) ? "Draw" : null;
  };

  const handleClick = (i: number) => {
    if (board[i] || winner) return;
    const newBoard = [...board];
    newBoard[i] = isX ? "X" : "O";
    const w = checkWinner(newBoard);
    setBoard(newBoard);
    setWinner(w);
    setIsX(!isX);
  };

  const reset = () => { setBoard(Array(9).fill(null)); setIsX(true); setWinner(null); };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <Button variant="ghost" onClick={onBack}>← Back</Button>
        <span className="text-sm text-muted-foreground font-medium">
          {winner ? (winner === "Draw" ? "It's a draw!" : `${winner} wins!`) : `Turn: ${isX ? "X" : "O"}`}
        </span>
        <Button variant="outline" size="sm" onClick={reset}>Reset</Button>
      </div>
      <div className="grid grid-cols-3 gap-3 max-w-xs mx-auto">
        {board.map((cell, i) => (
          <button
            key={i}
            onClick={() => handleClick(i)}
            className={`aspect-square rounded-xl text-3xl font-bold flex items-center justify-center border transition-all ${
              cell ? "bg-card border-primary/30" : "bg-muted border-border hover:border-primary/50 hover:bg-accent cursor-pointer"
            }`}
          >
            <span className={cell === "X" ? "text-primary" : "text-destructive"}>{cell}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default TicTacToe;

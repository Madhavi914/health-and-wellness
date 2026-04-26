import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";

const SIZE = 4;
const TOTAL = SIZE * SIZE;

const NumberPuzzle = ({ onBack }: { onBack: () => void }) => {
  const [tiles, setTiles] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [won, setWon] = useState(false);

  const isSolvable = (arr: number[]) => {
    let inversions = 0;
    const nums = arr.filter((n) => n !== 0);
    for (let i = 0; i < nums.length; i++)
      for (let j = i + 1; j < nums.length; j++)
        if (nums[i] > nums[j]) inversions++;
    const blankRow = Math.floor(arr.indexOf(0) / SIZE);
    return (SIZE % 2 === 1) ? inversions % 2 === 0 : (inversions + blankRow) % 2 === 1;
  };

  const initGame = () => {
    let arr: number[];
    do {
      arr = Array.from({ length: TOTAL }, (_, i) => i).sort(() => Math.random() - 0.5);
    } while (!isSolvable(arr) || isWin(arr));
    setTiles(arr);
    setMoves(0);
    setWon(false);
  };

  const isWin = (arr: number[]) => arr.every((v, i) => v === (i + 1) % TOTAL);

  useEffect(() => { initGame(); }, []);

  const handleClick = (index: number) => {
    if (won) return;
    const blank = tiles.indexOf(0);
    const row = Math.floor(index / SIZE), col = index % SIZE;
    const bRow = Math.floor(blank / SIZE), bCol = blank % SIZE;
    if ((Math.abs(row - bRow) + Math.abs(col - bCol)) !== 1) return;

    const newTiles = [...tiles];
    [newTiles[index], newTiles[blank]] = [newTiles[blank], newTiles[index]];
    setTiles(newTiles);
    setMoves((m) => m + 1);
    if (isWin(newTiles)) setWon(true);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <Button variant="ghost" onClick={onBack}>← Back</Button>
        <span className="text-sm text-muted-foreground">Moves: {moves}</span>
        <Button variant="outline" size="sm" onClick={initGame}>Reset</Button>
      </div>
      {won && (
        <div className="text-center mb-4 p-4 rounded-xl bg-primary/10">
          <p className="text-xl font-serif text-foreground">🎉 Solved in {moves} moves!</p>
        </div>
      )}
      <div className="grid grid-cols-4 gap-2 max-w-xs mx-auto">
        {tiles.map((tile, i) => (
          <button
            key={i}
            onClick={() => handleClick(i)}
            className={`aspect-square rounded-xl text-lg font-bold flex items-center justify-center transition-all border ${
              tile === 0
                ? "bg-transparent border-transparent"
                : "bg-card border-border hover:border-primary/50 hover:scale-105 cursor-pointer text-foreground"
            }`}
          >
            {tile || ""}
          </button>
        ))}
      </div>
    </div>
  );
};

export default NumberPuzzle;

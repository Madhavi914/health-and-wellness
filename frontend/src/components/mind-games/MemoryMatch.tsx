import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const EMOJIS = ["🍎", "🍕", "🎸", "🚀", "🌈", "🐶", "🎯", "🔥"];

interface CardItem {
  id: number;
  emoji: string;
  flipped: boolean;
  matched: boolean;
}

const MemoryMatch = ({ onBack }: { onBack: () => void }) => {
  const [cards, setCards] = useState<CardItem[]>([]);
  const [selected, setSelected] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [won, setWon] = useState(false);

  const initGame = () => {
    const shuffled = [...EMOJIS, ...EMOJIS]
      .sort(() => Math.random() - 0.5)
      .map((emoji, i) => ({ id: i, emoji, flipped: false, matched: false }));
    setCards(shuffled);
    setSelected([]);
    setMoves(0);
    setWon(false);
  };

  useEffect(() => { initGame(); }, []);

  useEffect(() => {
    if (selected.length === 2) {
      setMoves((m) => m + 1);
      const [a, b] = selected;
      if (cards[a].emoji === cards[b].emoji) {
        setCards((prev) => prev.map((c, i) => (i === a || i === b ? { ...c, matched: true } : c)));
        setSelected([]);
      } else {
        setTimeout(() => {
          setCards((prev) => prev.map((c, i) => (i === a || i === b ? { ...c, flipped: false } : c)));
          setSelected([]);
        }, 800);
      }
    }
  }, [selected]);

  useEffect(() => {
    if (cards.length > 0 && cards.every((c) => c.matched)) setWon(true);
  }, [cards]);

  const handleClick = (index: number) => {
    if (selected.length >= 2 || cards[index].flipped || cards[index].matched) return;
    setCards((prev) => prev.map((c, i) => (i === index ? { ...c, flipped: true } : c)));
    setSelected((prev) => [...prev, index]);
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
          <p className="text-xl font-serif text-foreground">🎉 You won in {moves} moves!</p>
        </div>
      )}
      <div className="grid grid-cols-4 gap-3 max-w-md mx-auto">
        {cards.map((card, i) => (
          <button
            key={card.id}
            onClick={() => handleClick(i)}
            className={`aspect-square rounded-xl text-3xl flex items-center justify-center transition-all duration-300 border ${
              card.flipped || card.matched
                ? "bg-card border-primary/30 scale-100"
                : "bg-muted border-border hover:border-primary/50 hover:scale-105 cursor-pointer"
            } ${card.matched ? "opacity-60" : ""}`}
          >
            {card.flipped || card.matched ? card.emoji : "❓"}
          </button>
        ))}
      </div>
    </div>
  );
};

export default MemoryMatch;

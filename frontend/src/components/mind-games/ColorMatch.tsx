import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";

const COLORS = [
  { name: "Red", class: "bg-red-500" },
  { name: "Blue", class: "bg-blue-500" },
  { name: "Green", class: "bg-green-500" },
  { name: "Yellow", class: "bg-yellow-500" },
  { name: "Purple", class: "bg-purple-500" },
  { name: "Orange", class: "bg-orange-500" },
];

const genSequence = (len: number) =>
  Array.from({ length: len }, () => COLORS[Math.floor(Math.random() * COLORS.length)]);

const ColorMatch = ({ onBack }: { onBack: () => void }) => {
  const [sequence, setSequence] = useState(genSequence(4));
  const [playerSeq, setPlayerSeq] = useState<typeof COLORS[0][]>([]);
  const [phase, setPhase] = useState<"memorize" | "input" | "result">("memorize");
  const [score, setScore] = useState(0);
  const [round, setRound] = useState(1);
  const [showIdx, setShowIdx] = useState(-1);

  const startMemorize = useCallback((seq: typeof COLORS[0][]) => {
    setPhase("memorize");
    setPlayerSeq([]);
    let i = 0;
    const interval = setInterval(() => {
      setShowIdx(i);
      i++;
      if (i >= seq.length) {
        clearInterval(interval);
        setTimeout(() => { setShowIdx(-1); setPhase("input"); }, 800);
      }
    }, 700);
  }, []);

  useEffect(() => { startMemorize(sequence); }, []);

  const handlePick = (color: typeof COLORS[0]) => {
    if (phase !== "input") return;
    const next = [...playerSeq, color];
    setPlayerSeq(next);

    const idx = next.length - 1;
    if (next[idx].name !== sequence[idx].name) {
      setPhase("result");
      return;
    }
    if (next.length === sequence.length) {
      setScore((s) => s + 1);
      const newRound = round + 1;
      setRound(newRound);
      const newSeq = genSequence(4 + Math.floor(newRound / 2));
      setSequence(newSeq);
      setTimeout(() => startMemorize(newSeq), 500);
    }
  };

  const restart = () => {
    setScore(0);
    setRound(1);
    const s = genSequence(4);
    setSequence(s);
    startMemorize(s);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <Button variant="ghost" onClick={onBack}>← Back</Button>
        <span className="text-sm text-muted-foreground">Score: {score} · Round {round}</span>
        <Button variant="outline" size="sm" onClick={restart}>Reset</Button>
      </div>

      {phase === "result" && (
        <div className="text-center mb-6 p-4 rounded-xl bg-destructive/10">
          <p className="text-xl font-serif text-foreground">Game Over! Score: {score}</p>
          <Button onClick={restart} className="mt-3">Play Again</Button>
        </div>
      )}

      <div className="max-w-md mx-auto text-center space-y-6">
        {phase === "memorize" && (
          <>
            <p className="text-sm text-muted-foreground">Memorize the sequence!</p>
            <div className="flex justify-center gap-2 flex-wrap">
              {sequence.map((c, i) => (
                <div
                  key={i}
                  className={`w-12 h-12 rounded-xl transition-all duration-300 border-2 ${
                    i === showIdx ? `${c.class} border-foreground scale-110` : "bg-muted border-border"
                  }`}
                />
              ))}
            </div>
          </>
        )}

        {phase === "input" && (
          <>
            <p className="text-sm text-muted-foreground">
              Tap the colors in order! ({playerSeq.length}/{sequence.length})
            </p>
            <div className="flex justify-center gap-2 mb-4">
              {sequence.map((_, i) => (
                <div
                  key={i}
                  className={`w-10 h-10 rounded-lg border-2 transition-all ${
                    i < playerSeq.length
                      ? `${playerSeq[i].class} border-foreground/30`
                      : "bg-muted border-border"
                  }`}
                />
              ))}
            </div>
          </>
        )}

        {phase !== "result" && (
          <div className="grid grid-cols-3 gap-3 max-w-xs mx-auto">
            {COLORS.map((color) => (
              <button
                key={color.name}
                onClick={() => handlePick(color)}
                disabled={phase !== "input"}
                className={`${color.class} h-16 rounded-xl transition-all hover:scale-105 hover:shadow-lg disabled:opacity-40 disabled:hover:scale-100`}
              >
                <span className="text-white text-xs font-medium drop-shadow">{color.name}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ColorMatch;

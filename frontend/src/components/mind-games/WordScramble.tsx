import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const WORDS = [
  { word: "HEALTH", hint: "State of well-being" },
  { word: "FITNESS", hint: "Physical condition" },
  { word: "PROTEIN", hint: "Muscle-building nutrient" },
  { word: "CARDIO", hint: "Heart exercise" },
  { word: "YOGA", hint: "Mind-body practice" },
  { word: "MUSCLE", hint: "Body tissue for movement" },
  { word: "ENERGY", hint: "Power for activity" },
  { word: "WATER", hint: "Essential hydration" },
  { word: "SLEEP", hint: "Nightly recovery" },
  { word: "DIET", hint: "What you eat" },
];

const scramble = (w: string) => w.split("").sort(() => Math.random() - 0.5).join("");

const WordScramble = ({ onBack }: { onBack: () => void }) => {
  const [index, setIndex] = useState(0);
  const [scrambled, setScrambled] = useState("");
  const [guess, setGuess] = useState("");
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<"correct" | "wrong" | null>(null);

  const current = WORDS[index];

  const newWord = (i: number) => {
    let s = scramble(WORDS[i].word);
    while (s === WORDS[i].word) s = scramble(WORDS[i].word);
    setScrambled(s);
    setGuess("");
    setFeedback(null);
  };

  useEffect(() => { newWord(0); }, []);

  const checkAnswer = () => {
    if (guess.toUpperCase().trim() === current.word) {
      setScore((s) => s + 1);
      setFeedback("correct");
      setTimeout(() => {
        const next = (index + 1) % WORDS.length;
        setIndex(next);
        newWord(next);
      }, 1000);
    } else {
      setFeedback("wrong");
    }
  };

  const skip = () => {
    const next = (index + 1) % WORDS.length;
    setIndex(next);
    newWord(next);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <Button variant="ghost" onClick={onBack}>← Back</Button>
        <span className="text-sm text-muted-foreground">Score: {score}</span>
        <Button variant="outline" size="sm" onClick={skip}>Skip</Button>
      </div>
      <div className="max-w-md mx-auto text-center space-y-6">
        <div className="text-4xl font-bold tracking-[0.3em] text-primary font-serif">{scrambled}</div>
        <p className="text-sm text-muted-foreground">Hint: {current.hint}</p>
        <div className="flex gap-2">
          <Input
            value={guess}
            onChange={(e) => { setGuess(e.target.value); setFeedback(null); }}
            onKeyDown={(e) => e.key === "Enter" && checkAnswer()}
            placeholder="Type your answer..."
            className={feedback === "correct" ? "border-primary" : feedback === "wrong" ? "border-destructive" : ""}
          />
          <Button onClick={checkAnswer}>Check</Button>
        </div>
        {feedback === "correct" && <p className="text-primary font-medium">✅ Correct!</p>}
        {feedback === "wrong" && <p className="text-destructive font-medium">❌ Try again!</p>}
      </div>
    </div>
  );
};

export default WordScramble;

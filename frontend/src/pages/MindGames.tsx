import { useState } from "react";
import AppHeader from "@/components/layout/AppHeader";
import { Brain, X, FileText, Hash, Palette, ArrowLeft } from "lucide-react";

import MemoryMatch from "@/components/mind-games/MemoryMatch";
import TicTacToe from "@/components/mind-games/TicTacToe";
import WordScramble from "@/components/mind-games/WordScramble";
import NumberPuzzle from "@/components/mind-games/NumberPuzzle";
import ColorMatch from "@/components/mind-games/ColorMatch";

const games = [
  { id: "memory", icon: Brain, title: "Memory Match", desc: "Train your memory", gradient: "from-pink-500 to-purple-500" },
  { id: "tictactoe", icon: X, title: "Tic Tac Toe", desc: "Classic strategy battle", gradient: "from-red-500 to-orange-500" },
  { id: "word", icon: FileText, title: "Word Scramble", desc: "Test your vocabulary", gradient: "from-yellow-400 to-orange-500" },
  { id: "number", icon: Hash, title: "Number Puzzle", desc: "Challenge your logic", gradient: "from-blue-500 to-cyan-400" },
  { id: "color", icon: Palette, title: "Color Match", desc: "Speed & accuracy game", gradient: "from-purple-500 to-indigo-500" },
];

const MindGames = () => {
  const [activeGame, setActiveGame] = useState<string | null>(null);

  const renderGame = () => {
    const back = () => setActiveGame(null);

    switch (activeGame) {
      case "memory": return <MemoryMatch onBack={back} />;
      case "tictactoe": return <TicTacToe onBack={back} />;
      case "word": return <WordScramble onBack={back} />;
      case "number": return <NumberPuzzle onBack={back} />;
      case "color": return <ColorMatch onBack={back} />;
      default: return null;
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden text-white">

      {/* BACKGROUND */}
      <div className="bg-layer"></div>
      <div className="bg-glow"></div>

      <AppHeader />

      <main className="relative z-10 container mx-auto px-6 py-12">

        {activeGame ? (
          <div className="max-w-2xl mx-auto">

            <button
              onClick={() => setActiveGame(null)}
              className="text-sm text-purple-300 mb-6 hover:text-purple-200"
            >
              ← Back
            </button>

            <h2 className="game-title mb-6">
              {games.find(g => g.id === activeGame)?.title}
            </h2>

            <div className="game-box">
              {renderGame()}
            </div>

          </div>
        ) : (
          <>
            <h1 className="game-title mb-2">Brain Games</h1>
            <p className="subtitle mb-12">
              Push your limits. Train your brain.
            </p>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

              {games.map((game) => (
                <div
                  key={game.id}
                  onClick={() => setActiveGame(game.id)}
                  className="game-tile"
                >

                  {/* 🔥 NEW ICON STYLE */}
                  <div className={`icon-box bg-gradient-to-br ${game.gradient}`}>
                    <game.icon className="w-6 h-6 text-white" />
                  </div>

                  <h3 className="tile-title">
                    {game.title}
                  </h3>

                  <p className="tile-desc">
                    {game.desc}
                  </p>

                </div>
              ))}

            </div>
          </>
        )}

      </main>

      <style>{`

        .bg-layer {
          position: absolute;
          inset: 0;
          background:
            radial-gradient(circle at 20% 30%, rgba(120,0,255,0.3), transparent 40%),
            radial-gradient(circle at 80% 70%, rgba(0,120,255,0.25), transparent 40%),
            linear-gradient(135deg, #0a0a0f, #120018, #0d0d1f);
          z-index: -2;
        }

        .bg-glow {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at center, rgba(255,255,255,0.05), transparent 70%);
          z-index: -1;
        }

        .game-title {
          font-size: 42px;
          font-weight: 800;
          background: linear-gradient(90deg, #a855f7, #3b82f6);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .subtitle {
          color: #aaa;
        }

        .game-tile {
          padding: 28px;
          border-radius: 18px;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.08);
          backdrop-filter: blur(14px);
          transition: all 0.3s ease;
          cursor: pointer;
        }

        .game-tile:hover {
          transform: translateY(-8px) scale(1.02);
          box-shadow: 0 20px 40px rgba(0,0,0,0.6);
        }

        /* 🔥 ICON BOX */
        .icon-box {
          width: 50px;
          height: 50px;
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 14px;
          box-shadow: 0 0 20px rgba(255,255,255,0.1);
        }

        .tile-title {
          font-size: 18px;
          font-weight: 600;
        }

        .tile-desc {
          font-size: 13px;
          color: #aaa;
        }

        .game-box {
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.1);
          backdrop-filter: blur(12px);
          border-radius: 16px;
          padding: 20px;
        }
          /* 🎯 FIX WORD SCRAMBLE INPUT VISIBILITY */
input {
  color: black !important;
  background: white !important;
  border: 1px solid #ccc !important;
}

input::placeholder {
  color: #666 !important;
}

      `}</style>

    </div>
  );
};

export default MindGames;
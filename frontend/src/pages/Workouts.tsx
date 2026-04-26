import { useState, useEffect } from "react";
import { api } from "@/lib/api";
import AppHeader from "@/components/layout/AppHeader";
import { Button } from "@/components/ui/button";
import { Dumbbell, Clock, Flame, Play, Filter, X } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";

interface Workout {
  id: string;
  title: string;
  description: string | null;
  category: string;
  difficulty: string;
  duration_minutes: number | null;
  video_url: string | null;
}

const categories = ["all", "strength", "cardio", "yoga", "meditation"];
const difficulties = ["all", "beginner", "intermediate", "advanced"];

const categoryIcons: Record<string, string> = {
  strength: "💪",
  cardio: "🏃",
  yoga: "🧘",
  meditation: "🧠",
};

const difficultyColors: Record<string, string> = {
  beginner: "bg-green-400/10 text-green-300 border border-green-400/20",
  intermediate: "bg-yellow-400/10 text-yellow-300 border border-yellow-400/20",
  advanced: "bg-red-400/10 text-red-300 border border-red-400/20",
};

const Workouts = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [category, setCategory] = useState("all");
  const [difficulty, setDifficulty] = useState("all");

  // 🎬 SESSION MODE STATES
  const [sessionWorkout, setSessionWorkout] = useState<Workout | null>(null);
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);

  useEffect(() => {
    if (!loading && !user) navigate("/auth");
  }, [user, loading, navigate]);

  useEffect(() => {
    api.get<Workout[]>("/workouts/library").then(({ data }) => {
      if (data && Array.isArray(data)) {
        let filtered = data;
        if (category !== "all") filtered = filtered.filter((w) => w.category === category);
        if (difficulty !== "all") filtered = filtered.filter((w) => w.difficulty === difficulty);
        setWorkouts(filtered);
      }
    });
  }, [category, difficulty]);

  if (loading) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-zinc-900 to-black text-white">
      <AppHeader />

      <main className="container mx-auto px-4 py-10">

        {/* HEADER */}
        <div className="mb-10">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent flex items-center gap-3">
            <Dumbbell className="text-purple-400" />
            Workout Library
          </h1>
          <p className="text-gray-400 mt-2">
            Train smarter. Build discipline. Stay consistent.
          </p>
        </div>

        {/* 🎬 SESSION MODE VIDEO PLAYER */}
        {selectedVideo && (
          <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-4">
            <div className="w-full max-w-5xl">

              {/* header */}
              <div className="flex justify-between items-center mb-3">
                <h2 className="text-white text-lg font-semibold">
                  {sessionWorkout?.title || "Workout Session"}
                </h2>

                <button
                  onClick={() => {
                    setSelectedVideo(null);
                    setSessionWorkout(null);
                  }}
                  className="flex items-center gap-1 text-red-400 hover:text-red-300"
                >
                  <X size={18} />
                  End Session
                </button>
              </div>

              {/* video */}
              <iframe
                className="w-full aspect-video rounded-2xl border border-white/10 shadow-2xl"
                src={selectedVideo.replace("watch?v=", "embed/")}
                title="Workout Video"
                allowFullScreen
              />
            </div>
          </div>
        )}

        {/* FILTERS */}
        <div className="flex flex-wrap gap-2 mb-6">
          <div className="flex items-center gap-2 text-gray-400 mr-4">
            <Filter size={16} />
            Category:
          </div>

          {categories.map((c) => (
            <Button
              key={c}
              size="sm"
              variant={category === c ? "default" : "outline"}
              onClick={() => setCategory(c)}
              className="bg-white/5 border-white/10 hover:bg-white/10 capitalize"
            >
              {c}
            </Button>
          ))}
        </div>

        <div className="flex flex-wrap gap-2 mb-10">
          <div className="flex items-center gap-2 text-gray-400 mr-4">
            <Flame size={16} />
            Difficulty:
          </div>

          {difficulties.map((d) => (
            <Button
              key={d}
              size="sm"
              variant={difficulty === d ? "default" : "outline"}
              onClick={() => setDifficulty(d)}
              className="bg-white/5 border-white/10 hover:bg-white/10 capitalize"
            >
              {d}
            </Button>
          ))}
        </div>

        {/* GRID */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {workouts.map((w) => (
            <div
              key={w.id}
              className="rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl p-5 transition-all duration-300 hover:scale-105 hover:bg-white/10"
            >

              <div className="text-5xl mb-4 text-center">
                {categoryIcons[w.category] || "🏋️"}
              </div>

              <div className="flex justify-between items-center mb-2">
                <span className={`text-xs px-2 py-1 rounded-full ${difficultyColors[w.difficulty]}`}>
                  {w.difficulty}
                </span>
                <span className="text-xs text-gray-400 capitalize">
                  {w.category}
                </span>
              </div>

              <h3 className="text-lg font-semibold mb-1">
                {w.title}
              </h3>

              <p className="text-sm text-gray-400 mb-4 line-clamp-2">
                {w.description}
              </p>

              <div className="flex justify-between items-center">

                {w.duration_minutes && (
                  <div className="flex items-center gap-1 text-sm text-gray-400">
                    <Clock size={14} />
                    {w.duration_minutes} min
                  </div>
                )}

                {/* SESSION START BUTTON */}
                <Button
                  size="sm"
                  className="bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 hover:opacity-90 shadow-lg"
                  onClick={() => {
                    if (w.video_url) {
                      setSessionWorkout(w);
                      setSelectedVideo(w.video_url);
                    }
                  }}
                >
                  <Play size={14} className="mr-1" />
                  Start
                </Button>

              </div>

            </div>
          ))}
        </div>

      </main>
    </div>
  );
};

export default Workouts;
import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/button";
import AppHeader from "@/components/layout/AppHeader";
import { Trophy, Medal, Target, Flame } from "lucide-react";

interface Challenge {
  id: string;
  title: string;
  description: string | null;
  challenge_type: string;
  target_value: number;
  end_date: string;
  points_reward: number;
}

interface Participant {
  user_id: string;
  progress: number;
  challenge_id: string;
}

interface PointsEntry {
  user_id: string;
  total_points: number;
  level: number;
}

const Leaderboard = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const [challenges, setChallenges] = useState<Challenge[]>([]);
  const [participants, setParticipants] = useState<Participant[]>([]);
  const [leaderboard, setLeaderboard] = useState<PointsEntry[]>([]);
  const [myPoints, setMyPoints] = useState<PointsEntry | null>(null);
  const [tab, setTab] = useState<"leaderboard" | "challenges">("leaderboard");

  useEffect(() => {
    if (!loading && !user) navigate("/auth");
  }, [user, loading, navigate]);

  useEffect(() => {
    api.get<PointsEntry[]>("/leaderboard/points").then(({ data }) => {
      if (data) setLeaderboard(data);
    });

    api.get<Challenge[]>("/leaderboard/challenges").then(({ data }) => {
      if (data) setChallenges(data);
    });

    if (user) {
      api.get<PointsEntry>("/leaderboard/my-points").then(({ data }) => {
        if (data) setMyPoints(data);
      });

      api.get<Participant[]>("/leaderboard/my-participations").then(({ data }) => {
        if (data) setParticipants(data);
      });
    }
  }, [user]);

  const joinChallenge = async (challengeId: string) => {
    if (!user) return;
    const { error } = await api.post(`/leaderboard/join/${challengeId}`);
    if (!error) {
      setParticipants([...participants, { challenge_id: challengeId, user_id: user.id, progress: 0 }]);
    }
  };

  if (loading) return null;

  const medals = ["🥇", "🥈", "🥉"];

  return (
    <div className="relative min-h-screen text-white overflow-hidden">

      {/* 🌌 Background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#020617] via-[#0f172a] to-[#064e3b]" />

      {/* ✨ Glow */}
      <div className="absolute top-[-100px] left-[-100px] w-[400px] h-[400px] bg-cyan-500/20 blur-[150px] rounded-full" />
      <div className="absolute bottom-[-100px] right-[-100px] w-[400px] h-[400px] bg-green-500/20 blur-[150px] rounded-full" />

      <AppHeader />

      <main className="container py-10 relative z-10 max-w-4xl">

        {/* Header */}
        <div className="mb-10">
          <h1 className="font-serif text-4xl flex items-center gap-3">
            <Trophy className="w-8 h-8 text-yellow-400" />
            Leaderboard & Challenges
          </h1>
          <p className="text-gray-300 mt-2">Compete, earn points, and climb the ranks 🚀</p>
        </div>

        {/* 💎 My Stats */}
        {myPoints && (
          <div className="mb-8 rounded-2xl p-[1px] bg-gradient-to-r from-cyan-400/30 to-green-400/30">
            <div className="bg-[#0f172a]/80 backdrop-blur-xl rounded-2xl p-6 flex justify-between border border-white/10">
              <div>
                <p className="text-gray-400 text-sm">Your Score</p>
                <p className="text-3xl font-bold">{myPoints.total_points} pts</p>
              </div>
              <div className="text-right">
                <p className="text-gray-400 text-sm">Level</p>
                <p className="text-3xl font-bold text-cyan-400">{myPoints.level}</p>
              </div>
            </div>
          </div>
        )}

        {/* Tabs */}
        <div className="flex gap-3 mb-8">
          <Button
            onClick={() => setTab("leaderboard")}
            className={`px-5 ${tab === "leaderboard" ? "bg-cyan-500 text-black" : "bg-white/10 text-white"}`}
          >
            <Medal className="w-4 h-4 mr-1" /> Rankings
          </Button>

          <Button
            onClick={() => setTab("challenges")}
            className={`px-5 ${tab === "challenges" ? "bg-green-500 text-black" : "bg-white/10 text-white"}`}
          >
            <Target className="w-4 h-4 mr-1" /> Challenges
          </Button>
        </div>

        {/* 🏆 Leaderboard */}
        {tab === "leaderboard" && (
          <div className="space-y-3">

            {leaderboard.map((entry, i) => (
              <div
                key={entry.user_id}
                className={`rounded-xl p-[1px] transition-all duration-300 ${
                  i < 3
                    ? "bg-gradient-to-r from-yellow-400/40 to-orange-400/40"
                    : "bg-white/10"
                }`}
              >
                <div className="bg-[#0f172a]/80 rounded-xl p-4 flex justify-between items-center border border-white/10">
                  
                  <div className="flex items-center gap-3">
                    <span className="text-xl w-8 text-center">
                      {i < 3 ? medals[i] : `#${i + 1}`}
                    </span>

                    <div>
                      <p className="font-medium">
                        {entry.user_id === user?.id ? "You" : `User ${i + 1}`}
                      </p>
                      <p className="text-xs text-gray-400">Level {entry.level}</p>
                    </div>
                  </div>

                  <span className="font-bold text-cyan-400">
                    {entry.total_points} pts
                  </span>
                </div>
              </div>
            ))}

            {leaderboard.length === 0 && (
              <p className="text-center text-gray-400 py-10">
                No entries yet.
              </p>
            )}
          </div>
        )}

        {/* 🎯 Challenges */}
        {tab === "challenges" && (
          <div className="space-y-4">

            {challenges.map((ch) => {
              const joined = participants.some((p) => p.challenge_id === ch.id);
              const daysLeft = Math.max(
                0,
                Math.ceil((new Date(ch.end_date).getTime() - Date.now()) / 86400000)
              );

              return (
                <div
                  key={ch.id}
                  className="rounded-2xl p-[1px] bg-gradient-to-r from-green-400/30 to-cyan-400/30 hover:scale-[1.02] transition"
                >
                  <div className="bg-[#0f172a]/80 rounded-2xl p-5 border border-white/10">
                    
                    <h3 className="text-lg font-semibold">{ch.title}</h3>
                    <p className="text-sm text-gray-400 mt-1">{ch.description}</p>

                    <div className="flex gap-4 mt-3 text-sm text-gray-300">
                      <span className="flex items-center gap-1">
                        <Flame className="w-4 h-4" /> {ch.points_reward} pts
                      </span>
                      <span>{daysLeft} days left</span>
                      <span>Target: {ch.target_value}</span>
                    </div>

                    <Button
                      className="mt-4 w-full bg-gradient-to-r from-cyan-500 to-green-500 text-black"
                      onClick={() => !joined && joinChallenge(ch.id)}
                      disabled={joined}
                    >
                      {joined ? "Joined ✓" : "Join Challenge"}
                    </Button>

                  </div>
                </div>
              );
            })}

          </div>
        )}

      </main>
    </div>
  );
};

export default Leaderboard;
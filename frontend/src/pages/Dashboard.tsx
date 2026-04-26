import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import BmiCalculator from "@/components/dashboard/BmiCalculator";
import WaterTracker from "@/components/dashboard/WaterTracker";
import MoodTracker from "@/components/dashboard/MoodTracker";
import WorkoutLog from "@/components/dashboard/WorkoutLog";
import StepCounter from "@/components/dashboard/StepCounter";
import LanguageSelector from "@/components/dashboard/LanguageSelector";
import AppHeader from "@/components/layout/AppHeader";
import { api } from "@/lib/api";
import { useLanguage } from "@/contexts/LanguageContext";

const Dashboard = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [profile, setProfile] = useState<{ full_name: string | null }>({ full_name: null });

  const useCountUp = (end: number) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
      let start = 0;
      const duration = 800;
      const step = Math.ceil(end / (duration / 20));

      const timer = setInterval(() => {
        start += step;
        if (start >= end) {
          start = end;
          clearInterval(timer);
        }
        setCount(start);
      }, 20);

      return () => clearInterval(timer);
    }, [end]);

    return count;
  };

  const bmi = useCountUp(22);
  const water = useCountUp(5);
  const steps = useCountUp(3200);
  const mood = useCountUp(8);

  useEffect(() => {
    if (!loading && !user) navigate("/auth");
  }, [user, loading, navigate]);

  useEffect(() => {
    if (!user) return;
    api.get<{ full_name?: string }>("/dashboard/profile-name").then(({ data }) => {
      if (data) setProfile({ full_name: data.full_name ?? null });
    });
  }, [user]);

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#020617]">
        <div className="w-8 h-8 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin" />
      </div>
    );

  if (!user) return null;

  const greeting = () => {
    const h = new Date().getHours();
    return h < 12
      ? t("dashboard.goodMorning")
      : h < 18
      ? t("dashboard.goodAfternoon")
      : t("dashboard.goodEvening");
  };

  return (
    <div className="relative min-h-screen text-white overflow-hidden">

      {/* Background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#020617] via-[#0f172a] to-[#064e3b]" />

      {/* Glow */}
      <div className="absolute top-[-100px] left-[-100px] w-[400px] h-[400px] bg-cyan-500/20 rounded-full blur-[150px]" />
      <div className="absolute bottom-[-100px] right-[-100px] w-[400px] h-[400px] bg-green-500/20 rounded-full blur-[150px]" />

      <AppHeader />

      {/* 🔥 GLOBAL INPUT FIX */}
      <style>
        {`
          input {
            background: rgba(2, 6, 23, 0.7) !important;
            color: white !important;
            border: 1px solid rgba(255,255,255,0.2) !important;
          }

          input::placeholder {
            color: #94a3b8 !important;
          }
        `}
      </style>

      <main className="container py-10 relative z-10">

        {/* Greeting */}
        <div className="mb-10 flex items-start justify-between gap-4 flex-wrap">
          <div>
            <h1 className="font-serif text-4xl font-semibold">
              {greeting()},{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-green-400 bg-clip-text text-transparent">
                {profile.full_name || t("dashboard.welcomeBack")}
              </span>
              👋
            </h1>
            <p className="text-gray-300 mt-2">{t("dashboard.wellnessOverview")}</p>
          </div>

          <LanguageSelector />
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-10">
          {[
            { label: "BMI", value: bmi },
            { label: "Water", value: water },
            { label: "Steps", value: steps },
            { label: "Mood", value: mood },
          ].map((item, i) => (
            <div
              key={i}
              className="relative group rounded-xl p-[1px] bg-gradient-to-r from-cyan-400/30 to-green-400/30"
            >
              <div className="bg-[#0f172a]/80 backdrop-blur-xl rounded-xl p-4 text-center border border-white/10">
                <p className="text-gray-400 text-sm">{item.label}</p>
                <h2 className="text-2xl font-bold mt-1">{item.value}</h2>
              </div>
            </div>
          ))}
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {[ 
            <BmiCalculator />, 
            <WaterTracker />, 
            <MoodTracker />, 
            <StepCounter /> 
          ].map((Component, i) => (
            <div
              key={i}
              className="relative group rounded-2xl p-[1px] bg-gradient-to-r from-cyan-400/30 via-blue-400/20 to-green-400/30 transition-all duration-300 hover:scale-[1.03]"
            >
              <div className="bg-[#0f172a]/80 backdrop-blur-xl rounded-2xl p-5 border border-white/10 shadow-xl group-hover:shadow-cyan-500/20 transition">
                {Component}
              </div>
            </div>
          ))}

          <div className="md:col-span-2 lg:col-span-3 relative group rounded-2xl p-[1px] bg-gradient-to-r from-green-400/30 via-cyan-400/20 to-blue-400/30 transition-all duration-300 hover:scale-[1.01]">
            <div className="bg-[#0f172a]/80 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-xl group-hover:shadow-green-400/20 transition">
              <WorkoutLog />
            </div>
          </div>

        </div>

      </main>
    </div>
  );
};

export default Dashboard;
import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { api } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";
import AppHeader from "@/components/layout/AppHeader";
import { Brain, Utensils, Dumbbell, Loader2, History } from "lucide-react";
import DietPlanForm, { type DietFormData } from "@/components/ai-plans/DietPlanForm";
import DietPlanDisplay from "@/components/ai-plans/DietPlanDisplay";
import WorkoutPlanForm, { type WorkoutFormData } from "@/components/ai-plans/WorkoutPlanForm";
import WorkoutPlanDisplay from "@/components/ai-plans/WorkoutPlanDisplay";
import PlanHistory from "@/components/ai-plans/PlanHistory";

type ViewState =
  | "idle"
  | "diet_form"
  | "diet_loading"
  | "diet_result"
  | "workout_form"
  | "workout_loading"
  | "workout_result"
  | "history"
  | "history_detail";

const AiPlans = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [view, setView] = useState<ViewState>("idle");
  const [currentPlan, setCurrentPlan] = useState<any | null>(null);
  const [dietFormData, setDietFormData] = useState<DietFormData | null>(null);
  const [workoutFormData, setWorkoutFormData] = useState<WorkoutFormData | null>(null);
  const [historyRefreshKey, setHistoryRefreshKey] = useState(0);

  useEffect(() => {
    if (!loading && !user) navigate("/auth");
  }, [user, loading, navigate]);

  const generatePlan = async (type: "diet" | "workout", formData: any) => {
    if (!user) return;

    setView(type === "diet" ? "diet_loading" : "workout_loading");

    try {
      const { data, error } = await api.post("/ai-plans/generate", {
        plan_type: type,
        form_data: formData,
      });

      if (error) throw new Error(error.message);

      if (data) {
        setCurrentPlan(data);
        setView(type === "diet" ? "diet_result" : "workout_result");
        setHistoryRefreshKey((k) => k + 1);
        toast({ title: "Plan generated 🚀" });
      }
    } catch (err: any) {
      toast({
        title: "Error",
        description: err?.message || "Failed",
        variant: "destructive",
      });
      setView(type === "diet" ? "diet_form" : "workout_form");
    }
  };

  if (loading) return null;

  return (
    <div className="relative min-h-screen text-white overflow-hidden">

      {/* 🌌 Background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#020617] via-[#0f172a] to-[#064e3b]" />

      <AppHeader />

      {/* 🔥 FINAL FORCE FIX (TEXT ALWAYS DARK) */}
      <style>
        {`
          form input,
          form select,
          form textarea {
            color: black !important;
          }

          form input::placeholder {
            color: #555 !important;
          }

          form label {
            color: #111 !important;
          }

          form button {
            color: black !important;
          }
        `}
      </style>

      <main className="container py-10 max-w-4xl relative z-10">

        <div className="mb-10">
          <h1 className="text-3xl font-semibold flex items-center gap-3">
            <Brain className="text-cyan-400" />
            AI Health Plans
          </h1>
          <p className="text-gray-400 mt-2">
            Generate personalized diet and workout plans powered by AI
          </p>
        </div>

        {/* IDLE */}
        {view === "idle" && (
          <div className="space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">

              <button onClick={() => setView("diet_form")} className="bg-[#0f172a]/80 p-6 rounded-2xl border border-white/10 text-left">
                <Utensils className="mb-3" />
                <h3 className="text-lg font-semibold">Generate Diet Plan</h3>
              </button>

              <button onClick={() => setView("workout_form")} className="bg-[#0f172a]/80 p-6 rounded-2xl border border-white/10 text-left">
                <Dumbbell className="mb-3" />
                <h3 className="text-lg font-semibold">Generate Workout Plan</h3>
              </button>

            </div>

            <button onClick={() => setView("history")} className="w-full bg-[#0f172a]/80 p-4 rounded-2xl border border-white/10">
              <History className="inline mr-2" />
              View Plan History
            </button>
          </div>
        )}

        {/* DIET FORM */}
        {view === "diet_form" && (
          <div className="bg-[#0f172a]/80 rounded-2xl p-6 border border-white/10">
            <h3 className="text-lg font-semibold mb-4">Create Diet Plan</h3>
            <DietPlanForm
              onSubmit={(data) => {
                setDietFormData(data);
                generatePlan("diet", data);
              }}
              loading={false}
              onCancel={() => setView("idle")}
            />
          </div>
        )}

        {/* WORKOUT FORM */}
        {view === "workout_form" && (
          <div className="bg-[#0f172a]/80 rounded-2xl p-6 border border-white/10">
            <h3 className="text-lg font-semibold mb-4">Create Workout Plan</h3>
            <WorkoutPlanForm
              onSubmit={(data) => {
                setWorkoutFormData(data);
                generatePlan("workout", data);
              }}
              loading={false}
              onCancel={() => setView("idle")}
            />
          </div>
        )}

        {/* LOADING */}
        {(view === "diet_loading" || view === "workout_loading") && (
          <div className="text-center py-20">
            <Loader2 className="animate-spin mx-auto mb-4" size={40} />
            <p>Generating your AI plan...</p>
          </div>
        )}

        {/* RESULT */}
        {(view === "diet_result" || view === "workout_result") && currentPlan && (
          <div>
            <button onClick={() => setView("idle")} className="mb-4">
              ← Back
            </button>

            {view === "diet_result" ? (
              <DietPlanDisplay plan={currentPlan} onRegenerate={() => {}} loading={false} />
            ) : (
              <WorkoutPlanDisplay plan={currentPlan} onRegenerate={() => {}} loading={false} />
            )}
          </div>
        )}

        {/* HISTORY */}
        {view === "history" && (
          <div>
            <button onClick={() => setView("idle")} className="mb-4">
              ← Back
            </button>
            <PlanHistory
              refreshKey={historyRefreshKey}
              onSelectPlan={(plan) => {
                setCurrentPlan(plan);
                setView("history_detail");
              }}
            />
          </div>
        )}

        {/* HISTORY DETAIL */}
        {view === "history_detail" && currentPlan && (
          <div>
            <button onClick={() => setView("history")} className="mb-4">
              ← Back
            </button>

            {currentPlan.plan_type === "diet" ? (
              <DietPlanDisplay plan={currentPlan} onRegenerate={() => {}} loading={false} />
            ) : (
              <WorkoutPlanDisplay plan={currentPlan} onRegenerate={() => {}} loading={false} />
            )}
          </div>
        )}

      </main>
    </div>
  );
};

export default AiPlans;
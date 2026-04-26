import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ChevronDown, ChevronUp, RefreshCw, Dumbbell, Target, Clock } from "lucide-react";

interface WorkoutPlanDisplayProps {
  plan: any;
  onRegenerate: () => void;
  loading: boolean;
}

const WorkoutPlanDisplay = ({ plan, onRegenerate, loading }: WorkoutPlanDisplayProps) => {
  const [expandedDay, setExpandedDay] = useState<number>(0);
  const content = plan.plan_content;

  if (!content?.days) return null;

  const splitColors: Record<string, string> = {
    push: "bg-cyan-500/20 text-cyan-300",
    pull: "bg-purple-500/20 text-purple-300",
    legs: "bg-green-500/20 text-green-300",
    upper: "bg-blue-500/20 text-blue-300",
    lower: "bg-pink-500/20 text-pink-300",
    full: "bg-gray-500/20 text-gray-300",
    rest: "bg-gray-500/20 text-gray-300",
    cardio: "bg-red-500/20 text-red-300",
  };

  const getTagClass = (focus: string) => {
    const key = focus?.toLowerCase() || "";
    for (const [k, v] of Object.entries(splitColors)) {
      if (key.includes(k)) return v;
    }
    return "bg-cyan-500/20 text-cyan-300";
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">

      {/* 🔥 HEADER */}
      <div className="bg-[#0f172a]/80 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-lg">
        <h3 className="font-serif text-xl text-white mb-1">
          {content.title || "Your Workout Plan"}
        </h3>

        <p className="text-gray-400 text-sm mb-4">
          {content.days.length}-day weekly split
          {content.split_type && ` · ${content.split_type}`}
        </p>

        <div className="flex flex-wrap gap-2">
          {content.days.map((day: any, i: number) => (
            <button
              key={i}
              onClick={() => setExpandedDay(i)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                expandedDay === i
                  ? "bg-gradient-to-r from-cyan-500 to-green-500 text-white shadow-md"
                  : "bg-white/10 text-gray-300 hover:bg-white/20"
              }`}
            >
              {day.day?.slice(0, 3)}
            </button>
          ))}
        </div>
      </div>

      {/* 📅 DAYS */}
      <div className="space-y-4">
        {content.days.map((day: any, i: number) => {
          const isOpen = expandedDay === i;

          return (
            <div
              key={i}
              className="bg-[#0f172a]/80 backdrop-blur-xl rounded-2xl border border-white/10 overflow-hidden transition-all"
            >
              {/* HEADER */}
              <button
                onClick={() => setExpandedDay(isOpen ? -1 : i)}
                className="w-full p-5 flex items-center justify-between text-left hover:bg-white/5 transition"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/20 flex items-center justify-center">
                    <Dumbbell className="w-5 h-5 text-cyan-400" />
                  </div>

                  <div>
                    <p className="font-semibold text-white">{day.day}</p>

                    <div className="flex items-center gap-2 mt-1 flex-wrap">
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full font-medium ${getTagClass(
                          day.focus
                        )}`}
                      >
                        {day.focus || "General"}
                      </span>

                      {day.estimated_duration && (
                        <span className="text-xs text-gray-400 flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {day.estimated_duration} min
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {isOpen ? (
                  <ChevronUp className="w-4 h-4 text-gray-400" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-gray-400" />
                )}
              </button>

              {/* CONTENT */}
              {isOpen && day.exercises?.length > 0 && (
                <div className="px-5 pb-5 space-y-3 animate-in fade-in slide-in-from-top-1 duration-200">

                  {day.exercises.map((ex: any, j: number) => (
                    <div
                      key={j}
                      className="bg-white/5 rounded-xl p-4 flex items-center justify-between border border-white/10"
                    >
                      <div className="flex-1">
                        <p className="font-medium text-sm text-white">
                          {ex.name}
                        </p>

                        <div className="flex items-center gap-2 mt-1 flex-wrap">
                          {ex.target_muscle && (
                            <span className="text-xs bg-purple-500/20 text-purple-300 px-2 py-0.5 rounded-full flex items-center gap-1">
                              <Target className="w-3 h-3" />
                              {ex.target_muscle}
                            </span>
                          )}

                          {ex.rest_seconds && (
                            <span className="text-xs text-gray-400">
                              Rest: {ex.rest_seconds}s
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="text-right">
                        {ex.sets && ex.reps && (
                          <p className="text-sm font-bold text-cyan-400">
                            {ex.sets} × {ex.reps}
                          </p>
                        )}
                        {ex.duration_minutes && (
                          <p className="text-sm font-bold text-green-400">
                            {ex.duration_minutes} min
                          </p>
                        )}
                      </div>
                    </div>
                  ))}

                  {day.progressive_overload && (
                    <p className="text-xs text-gray-400 italic mt-2 px-1">
                      📈 {day.progressive_overload}
                    </p>
                  )}
                </div>
              )}

              {/* REST DAY */}
              {isOpen && (!day.exercises || day.exercises.length === 0) && (
                <div className="px-5 pb-5">
                  <p className="text-sm text-gray-400 italic">
                    Rest day — active recovery recommended
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* NOTES */}
      {content.notes && (
        <p className="text-sm text-gray-400 italic px-1">
          💡 {content.notes}
        </p>
      )}

      {/* BUTTON */}
      <Button
        onClick={onRegenerate}
        disabled={loading}
        className="w-full gap-2 bg-gradient-to-r from-cyan-500 to-green-500 text-white hover:opacity-90"
      >
        <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
        Regenerate Plan
      </Button>
    </div>
  );
};

export default WorkoutPlanDisplay;
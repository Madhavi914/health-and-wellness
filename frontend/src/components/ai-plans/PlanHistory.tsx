import { useState, useEffect } from "react";
import { api } from "@/lib/api";
import { useAuth } from "@/hooks/useAuth";
import { Utensils, Dumbbell, Clock, ChevronRight, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { format } from "date-fns";

interface PlanHistoryProps {
  onSelectPlan: (plan: any) => void;
  refreshKey?: number;
}

const PlanHistory = ({ onSelectPlan, refreshKey }: PlanHistoryProps) => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [plans, setPlans] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<"all" | "diet" | "workout">("all");

  const fetchPlans = async () => {
    if (!user) return;
    setLoading(true);
    const { data } = await api.get<any[]>("/ai-plans");
    if (data && Array.isArray(data)) setPlans(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchPlans();
  }, [user, refreshKey]);

  const deletePlan = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const { error } = await api.delete(`/ai-plans/${id}`);
    if (error) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    } else {
      setPlans((prev) => prev.filter((p) => p.id !== id));
      toast({ title: "Plan deleted" });
    }
  };

  const filtered = filter === "all" ? plans : plans.filter((p) => p.plan_type === filter);

  if (loading) {
    return (
      <div className="glass-card rounded-2xl p-8 text-center">
        <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-sm text-muted-foreground mt-3">Loading history...</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Filter tabs */}
      <div className="flex gap-2">
        {(["all", "diet", "workout"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              filter === f
                ? "bg-primary text-primary-foreground shadow-md"
                : "bg-muted text-muted-foreground hover:bg-muted/80"
            }`}
          >
            {f === "all" ? "All" : f === "diet" ? "🥗 Diet" : "💪 Workout"}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="glass-card rounded-2xl p-8 text-center">
          <p className="text-muted-foreground text-sm">No plans yet. Generate your first one!</p>
        </div>
      ) : (
        <div className="space-y-2">
          {filtered.map((plan) => {
            const content = plan.plan_content;
            const title = content?.title || (plan.plan_type === "diet" ? "Diet Plan" : "Workout Plan");
            const isDiet = plan.plan_type === "diet";

            return (
              <button
                key={plan.id}
                onClick={() => onSelectPlan(plan)}
                className="glass-card rounded-xl p-4 w-full text-left hover:bg-muted/40 transition-all group flex items-center gap-3"
              >
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                  isDiet ? "bg-secondary" : "bg-primary/10"
                }`}>
                  {isDiet ? <Utensils className="w-5 h-5 text-accent" /> : <Dumbbell className="w-5 h-5 text-primary" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-foreground text-sm truncate">{title}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <Clock className="w-3 h-3 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">
                      {format(new Date(plan.created_at), "MMM d, yyyy · h:mm a")}
                    </span>
                    {isDiet && content?.daily_calories && (
                      <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full">
                        {content.daily_calories} kcal
                      </span>
                    )}
                    {!isDiet && content?.split_type && (
                      <span className="text-xs bg-accent/10 text-accent px-2 py-0.5 rounded-full">
                        {content.split_type}
                      </span>
                    )}
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity shrink-0"
                  onClick={(e) => deletePlan(plan.id, e)}
                >
                  <Trash2 className="w-3.5 h-3.5 text-destructive" />
                </Button>
                <ChevronRight className="w-4 h-4 text-muted-foreground shrink-0" />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default PlanHistory;

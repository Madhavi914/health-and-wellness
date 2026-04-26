import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { api } from "@/lib/api";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { Dumbbell, Plus } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

interface WorkoutEntry { id: string; exercise_name: string; sets: number | null; reps: number | null; duration_minutes: number | null; recorded_at: string; }

const WorkoutLog = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const { t } = useLanguage();
  const [exercise, setExercise] = useState("");
  const [sets, setSets] = useState("");
  const [reps, setReps] = useState("");
  const [duration, setDuration] = useState("");
  const [logs, setLogs] = useState<WorkoutEntry[]>([]);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    if (!user) return;
    api.get<WorkoutEntry[]>("/dashboard/workout-logs").then(({ data }) => { if (data && Array.isArray(data)) setLogs(data); });
  }, [user]);

  const addWorkout = async () => {
    if (!user || !exercise) return;
    const { data, error } = await api.post("/dashboard/workout-logs", {
      exercise_name: exercise,
      sets: sets ? parseInt(sets) : null, reps: reps ? parseInt(reps) : null,
      duration_minutes: duration ? parseInt(duration) : null,
    });
    if (error) toast({ title: "Error", description: error.message, variant: "destructive" });
    else if (data) {
      setLogs([data as WorkoutEntry, ...logs.slice(0, 4)]);
      setExercise(""); setSets(""); setReps(""); setDuration(""); setShowForm(false);
      toast({ title: "💪" });
    }
  };

  return (
    <div className="glass-card rounded-2xl p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center"><Dumbbell className="w-5 h-5 text-primary" /></div>
          <h3 className="font-serif text-lg text-foreground">{t("workout.title")}</h3>
        </div>
        <Button variant="ghost" size="icon" onClick={() => setShowForm(!showForm)}><Plus className="w-5 h-5" /></Button>
      </div>
      {showForm && (
        <div className="bg-muted rounded-xl p-4 mb-4 space-y-3">
          <div><Label>{t("workout.exercise")}</Label><Input value={exercise} onChange={(e) => setExercise(e.target.value)} placeholder="Push-ups" /></div>
          <div className="grid grid-cols-3 gap-2">
            <div><Label>{t("workout.sets")}</Label><Input type="number" value={sets} onChange={(e) => setSets(e.target.value)} placeholder="3" /></div>
            <div><Label>{t("workout.reps")}</Label><Input type="number" value={reps} onChange={(e) => setReps(e.target.value)} placeholder="12" /></div>
            <div><Label>{t("workout.min")}</Label><Input type="number" value={duration} onChange={(e) => setDuration(e.target.value)} placeholder="30" /></div>
          </div>
          <Button onClick={addWorkout} className="w-full" size="sm">{t("workout.save")}</Button>
        </div>
      )}
      <div className="space-y-2">
        {logs.length === 0 && <p className="text-sm text-muted-foreground text-center py-4">{t("workout.noWorkouts")}</p>}
        {logs.map((log) => (
          <div key={log.id} className="flex items-center justify-between py-2 border-b border-border/50 last:border-0">
            <div>
              <p className="font-medium text-sm text-foreground">{log.exercise_name}</p>
              <p className="text-xs text-muted-foreground">
                {[log.sets && `${log.sets} ${t("workout.sets").toLowerCase()}`, log.reps && `${log.reps} ${t("workout.reps").toLowerCase()}`, log.duration_minutes && `${log.duration_minutes} ${t("workout.min").toLowerCase()}`].filter(Boolean).join(" · ")}
              </p>
            </div>
            <span className="text-xs text-muted-foreground">{new Date(log.recorded_at).toLocaleDateString()}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WorkoutLog;

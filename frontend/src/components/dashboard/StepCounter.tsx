import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Footprints, Plus, Target, Flame, TrendingUp } from "lucide-react";
import { api } from "@/lib/api";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";
import { useLanguage } from "@/contexts/LanguageContext";

const StepCounter = () => {
  const { user } = useAuth();
  const { t } = useLanguage();
  const [steps, setSteps] = useState(0);
  const [goal, setGoal] = useState(10000);
  const [inputValue, setInputValue] = useState("");
  const [loading, setLoading] = useState(true);
  const [weekData, setWeekData] = useState<{ day: string; steps: number }[]>([]);
  const today = new Date().toISOString().split("T")[0];

  useEffect(() => { if (user) { fetchToday(); fetchWeek(); } }, [user]);

  const fetchToday = async () => {
    const { data } = await api.get<{ steps: number; goal: number }>("/dashboard/steps");
    if (data) { setSteps(data.steps || 0); setGoal(data.goal || 10000); }
    setLoading(false);
  };

  const fetchWeek = async () => {
    const { data } = await api.get<{ recorded_date: string; steps: number }[]>("/dashboard/steps/week");
    const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const result: { day: string; steps: number }[] = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(); d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split("T")[0];
      const entry = data?.find((e) => (e.recorded_date?.split?.("T")[0] || e.recorded_date) === dateStr);
      result.push({ day: days[d.getDay()], steps: entry?.steps || 0 });
    }
    setWeekData(result);
  };

  const saveSteps = async (newSteps: number) => {
    const clamped = Math.max(0, newSteps); setSteps(clamped);
    const { error } = await api.post("/dashboard/steps", { steps: clamped, goal });
    if (error) toast.error("Failed to save steps"); else fetchWeek();
  };

  const addSteps = () => {
    const val = parseInt(inputValue);
    if (!isNaN(val) && val > 0) { saveSteps(steps + val); setInputValue(""); toast.success(`+${val}!`); }
  };

  const pct = Math.min((steps / goal) * 100, 100);
  const calories = Math.round(steps * 0.04);
  const km = (steps * 0.000762).toFixed(1);
  const radius = 58;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (pct / 100) * circumference;
  const maxWeekSteps = Math.max(...weekData.map((d) => d.steps), goal);

  if (loading) return null;

  return (
    <Card className="glass-card hover-lift">
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Footprints className="w-5 h-5 text-primary" />
          {t("steps.title")}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-center">
          <div className="relative w-36 h-36">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 128 128">
              <circle cx="64" cy="64" r={radius} fill="none" stroke="hsl(var(--muted))" strokeWidth="8" />
              <circle cx="64" cy="64" r={radius} fill="none" stroke="hsl(var(--primary))" strokeWidth="8" strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={strokeDashoffset} className="transition-all duration-700 ease-out" />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl font-bold text-foreground">{steps.toLocaleString()}</span>
              <span className="text-xs text-muted-foreground">/ {goal.toLocaleString()}</span>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="rounded-lg bg-muted/50 p-2">
            <Target className="w-4 h-4 mx-auto text-primary mb-0.5" />
            <p className="text-xs text-muted-foreground">{t("steps.goal")}</p>
            <p className="text-sm font-semibold text-foreground">{Math.round(pct)}%</p>
          </div>
          <div className="rounded-lg bg-muted/50 p-2">
            <Flame className="w-4 h-4 mx-auto text-accent mb-0.5" />
            <p className="text-xs text-muted-foreground">{t("steps.calories")}</p>
            <p className="text-sm font-semibold text-foreground">{calories}</p>
          </div>
          <div className="rounded-lg bg-muted/50 p-2">
            <TrendingUp className="w-4 h-4 mx-auto text-primary mb-0.5" />
            <p className="text-xs text-muted-foreground">{t("steps.distance")}</p>
            <p className="text-sm font-semibold text-foreground">{km} km</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Input type="number" placeholder={t("steps.addSteps")} value={inputValue} onChange={(e) => setInputValue(e.target.value)} onKeyDown={(e) => e.key === "Enter" && addSteps()} className="flex-1" />
          <Button size="sm" onClick={addSteps} disabled={!inputValue}><Plus className="w-4 h-4" /></Button>
        </div>
        <div className="flex gap-2 flex-wrap">
          {[500, 1000, 2000, 5000].map((v) => (
            <Button key={v} variant="outline" size="sm" className="text-xs flex-1" onClick={() => { saveSteps(steps + v); toast.success(`+${v}!`); }}>+{v}</Button>
          ))}
        </div>
        <div>
          <p className="text-xs font-medium text-muted-foreground mb-2">{t("steps.thisWeek")}</p>
          <div className="flex items-end gap-1 h-16">
            {weekData.map((d, i) => {
              const barH = maxWeekSteps > 0 ? (d.steps / maxWeekSteps) * 100 : 0;
              const isToday = i === weekData.length - 1;
              return (
                <div key={d.day} className="flex-1 flex flex-col items-center gap-0.5">
                  <div className={`w-full rounded-t-sm transition-all duration-500 ${isToday ? "bg-primary" : "bg-primary/30"}`} style={{ height: `${Math.max(barH, 4)}%` }} />
                  <span className={`text-[10px] ${isToday ? "text-foreground font-semibold" : "text-muted-foreground"}`}>{d.day}</span>
                </div>
              );
            })}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default StepCounter;

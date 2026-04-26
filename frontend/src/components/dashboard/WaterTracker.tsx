import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";
import { useAuth } from "@/hooks/useAuth";
import { Droplets, Plus, Minus } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const GOAL = 8;

const WaterTracker = () => {
  const { user } = useAuth();
  const { t } = useLanguage();
  const [glasses, setGlasses] = useState(0);

  useEffect(() => {
    if (!user) return;
    api.get<{ glasses: number }>("/dashboard/water").then(({ data }) => { if (data) setGlasses(data.glasses || 0); });
  }, [user]);

  const addGlass = async (amount: number) => {
    if (!user) return;
    const newTotal = Math.max(0, glasses + amount);
    setGlasses(newTotal);
    if (amount > 0) await api.post("/dashboard/water", { glasses: amount });
  };

  const pct = Math.min((glasses / GOAL) * 100, 100);

  return (
    <div className="glass-card rounded-2xl p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center">
          <Droplets className="w-5 h-5 text-accent" />
        </div>
        <h3 className="font-serif text-lg text-foreground">{t("water.title")}</h3>
      </div>
      <div className="flex items-center justify-center mb-4">
        <div className="relative w-32 h-32">
          <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
            <circle cx="50" cy="50" r="42" fill="none" stroke="hsl(var(--muted))" strokeWidth="8" />
            <circle cx="50" cy="50" r="42" fill="none" stroke="hsl(var(--accent))" strokeWidth="8"
              strokeDasharray={`${pct * 2.64} ${264 - pct * 2.64}`} strokeLinecap="round" className="transition-all duration-500" />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl font-bold text-foreground">{glasses}</span>
            <span className="text-xs text-muted-foreground">{t("water.ofGlasses").replace("{goal}", String(GOAL))}</span>
          </div>
        </div>
      </div>
      <div className="flex gap-2 justify-center">
        <Button variant="outline" size="icon" onClick={() => addGlass(-1)} disabled={glasses <= 0}><Minus className="w-4 h-4" /></Button>
        <Button size="icon" onClick={() => addGlass(1)}><Plus className="w-4 h-4" /></Button>
      </div>
    </div>
  );
};

export default WaterTracker;

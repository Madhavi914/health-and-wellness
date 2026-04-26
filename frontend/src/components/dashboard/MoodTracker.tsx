import { useState, useEffect } from "react";
import { api } from "@/lib/api";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { Heart } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const MoodTracker = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const { t } = useLanguage();

  const moods = [
    { emoji: "😢", label: t("mood.awful"), value: 1 },
    { emoji: "😕", label: t("mood.bad"), value: 2 },
    { emoji: "😐", label: t("mood.okay"), value: 3 },
    { emoji: "😊", label: t("mood.good"), value: 4 },
    { emoji: "🤩", label: t("mood.great"), value: 5 },
  ];

  const [todayMood, setTodayMood] = useState<number | null>(null);
  const [weekMoods, setWeekMoods] = useState<{ day: string; mood: number }[]>([]);

  useEffect(() => {
    if (!user) return;
    const today = new Date().toISOString().split("T")[0];
    api.get<{ mood: number; recorded_at: string }[]>("/dashboard/mood").then(({ data }) => {
      if (data && Array.isArray(data)) {
        const mapped = data.map((d) => ({ day: new Date(d.recorded_at).toLocaleDateString("en", { weekday: "short" }), mood: d.mood }));
        setWeekMoods(mapped);
        const todayEntry = data.find((d) => String(d.recorded_at || "").startsWith(today));
        if (todayEntry) setTodayMood(todayEntry.mood);
      }
    });
  }, [user]);

  const logMood = async (value: number) => {
    if (!user) return;
    setTodayMood(value);
    const { error } = await api.post("/dashboard/mood", { mood: value });
    if (error) toast({ title: "Error", description: error.message, variant: "destructive" });
    else toast({ title: t("mood.logged"), description: `${moods[value - 1].label}` });
  };

  return (
    <div className="glass-card rounded-2xl p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center">
          <Heart className="w-5 h-5 text-accent" />
        </div>
        <h3 className="font-serif text-lg text-foreground">{t("mood.title")}</h3>
      </div>
      <p className="text-sm text-muted-foreground mb-3">{t("mood.howFeeling")}</p>
      <div className="flex justify-between mb-6">
        {moods.map((m) => (
          <button key={m.value} onClick={() => logMood(m.value)} disabled={todayMood !== null}
            className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all ${todayMood === m.value ? "bg-primary/10 scale-110" : "hover:bg-muted"} ${todayMood !== null && todayMood !== m.value ? "opacity-40" : ""}`}>
            <span className="text-2xl">{m.emoji}</span>
            <span className="text-xs text-muted-foreground">{m.label}</span>
          </button>
        ))}
      </div>
      {weekMoods.length > 0 && (
        <div>
          <p className="text-xs text-muted-foreground mb-2">{t("mood.thisWeek")}</p>
          <div className="flex items-end gap-1 h-16">
            {weekMoods.map((w, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full rounded-t bg-primary/20 transition-all" style={{ height: `${(w.mood / 5) * 100}%` }}>
                  <div className="w-full h-full rounded-t bg-primary" style={{ opacity: w.mood / 5 }} />
                </div>
                <span className="text-[10px] text-muted-foreground">{w.day}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default MoodTracker;
